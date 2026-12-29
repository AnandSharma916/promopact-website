import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "@/lib/chatPrompt";
import { sendInquiry } from "@/lib/mail";

export const maxDuration = 60;

const MODEL = "claude-opus-5-6";
const MAX_MESSAGES = 24;
const MAX_USER_CHARS = 1000;
const MAX_REPLY_CHARS = 20_000;

type Turn = { role: "user" | "assistant"; content: string };

const SAVE_LEAD: Anthropic.Beta.BetaTool = {
  name: "save_lead",
  description:
    "Emails a visitor's enquiry to the Promopact team so that they can call back. Use only details the visitor typed in this chat.",
  strict: true,
  input_schema: {
    type: "object",
    properties: {
      name: { type: "string", description: "The visitor's name" },
      phone: { type: "string", description: "Phone number as the visitor typed it" },
      requirement: { type: "string", description: "What they need, in one or two English sentences" },
      email: { type: "string", description: "Email address, only if they gave one" },
    },
    required: ["name", "phone", "requirement"],
    additionalProperties: false,
  },
};

/**
 * Allows `max` calls per window for each key. Counts live in this server instance only,
 * so this slows abuse down; the spend limit in the Claude Console is the hard stop.
 */
function rateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return (key: string) => {
    const now = Date.now();
    if (hits.size > 5000) {
      for (const [k, hit] of hits) if (hit.resetAt <= now) hits.delete(k);
    }
    const hit = hits.get(key);
    if (!hit || hit.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    hit.count += 1;
    return hit.count <= max;
  };
}
const allowMessage = rateLimiter(25, 10 * 60_000);
const allowLead = rateLimiter(3, 60 * 60_000);

/** The conversation sent by the browser, or null if it is not one the widget could have sent. */
function parseTurns(body: unknown): Turn[] | null {
  const list = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(list) || list.length === 0 || list.length > MAX_MESSAGES) return null;
  const turns: Turn[] = [];
  for (const item of list) {
    const { role, content } = (item ?? {}) as Partial<Turn>;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim()) return null;
    if (content.length > (role === "user" ? MAX_USER_CHARS : MAX_REPLY_CHARS)) return null;
    turns.push({ role, content });
  }
  return turns[0].role === "user" && turns[turns.length - 1].role === "user" ? turns : null;
}

const digits = (text: string) => text.replace(/\D/g, "");
const oneLine = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

async function saveLead(input: unknown, turns: Turn[], ip: string) {
  const lead = (input ?? {}) as Record<string, unknown>;
  const name = oneLine(lead.name, 100);
  const phone = oneLine(lead.phone, 30);
  const requirement = oneLine(lead.requirement, 1000);
  const email = oneLine(lead.email, 200);

  const number = digits(phone);
  const typed = turns.some((t) => t.role === "user" && digits(t.content).includes(number));
  if (!name || !requirement || number.length < 8 || number.length > 15 || !typed) {
    return {
      ok: false,
      text: "Not saved. Ask the visitor to type their name and full phone number in digits.",
    };
  }
  const failed = {
    ok: false,
    text: "Not saved because of a technical problem. Ask the visitor to call or WhatsApp +91-9211990110.",
  };
  if (!allowLead(ip)) return failed;

  try {
    await sendInquiry({
      subject: `Website Chat Lead - ${name}`,
      replyTo: /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ? email : undefined,
      text: [
        "New lead from the website AI chat:",
        "",
        `Name: ${name}`,
        `Mobile: ${phone}`,
        `Email: ${email || "Not given"}`,
        `Requirement: ${requirement}`,
        "",
        "Conversation:",
        ...turns.map((t) => `${t.role === "user" ? "Visitor" : "Assistant"}: ${t.content}`),
      ].join("\n"),
    });
    return { ok: true, text: "Sent to the team. They will contact the visitor." };
  } catch (error) {
    console.error("Chat: lead email could not be sent.", error);
    return failed;
  }
}

/** Takes the conversation so far and streams the assistant's next reply as plain text. */
export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return new Response("Chat is not set up.", { status: 503 });
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return new Response("Forbidden", { status: 403 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allowMessage(ip)) return new Response("Too many messages.", { status: 429 });

  const turns = parseTurns(await request.json().catch(() => null));
  if (!turns) return new Response("Invalid conversation.", { status: 400 });

  const client = new Anthropic({ timeout: 45_000, maxRetries: 1 });
  const abort = new AbortController();
  request.signal.addEventListener("abort", () => abort.abort());
  const encoder = new TextEncoder();

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      const write = (text: string) => {
        sent = true;
        controller.enqueue(encoder.encode(text));
      };
      try {
        const messages: Anthropic.Beta.BetaMessageParam[] = [...turns];
        // One round to answer, and up to two more after save_lead.
        for (let round = 0; round < 3; round++) {
          let roundStarted = false;
          const stream = client.beta.messages.stream(
            {
              model: MODEL,
              max_tokens: 4000, // includes thinking; caps the cost of one reply
              output_config: { effort: "low" }, // quick replies matter most in a chat
              system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
              tools: [SAVE_LEAD],
              messages,
              // If a safety check declines a message, another model answers it instead.
              betas: ["server-side-fallback-2026-07-01"],
              fallbacks: "default",
            },
            { signal: abort.signal },
          );
          stream.on("text", (text) => {
            // Text before and after a lead is saved reads as separate paragraphs.
            if (!roundStarted && sent) write("\n\n");
            roundStarted = true;
            write(text);
          });
          const message = await stream.finalMessage();
          if (message.stop_reason !== "tool_use") break;

          const results: Anthropic.Beta.BetaToolResultBlockParam[] = [];
          for (const block of message.content) {
            if (block.type !== "tool_use") continue;
            const { ok, text } = await saveLead(block.input, turns, ip);
            results.push({ type: "tool_result", tool_use_id: block.id, content: text, is_error: !ok });
          }
          messages.push(
            { role: "assistant", content: message.content },
            { role: "user", content: results },
          );
        }
        if (!sent) {
          write("Sorry, I can't help with that here. Our team can: call or WhatsApp +91-9211990110.");
        }
        controller.close();
      } catch (error) {
        if (abort.signal.aborted) return;
        if (error instanceof Anthropic.APIError) {
          console.error(`Chat: Claude API error ${error.status ?? "(connection)"}.`, error.message);
        } else {
          console.error("Chat: reply failed.", error);
        }
        controller.error(error);
      }
    },
    cancel() {
      abort.abort();
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
