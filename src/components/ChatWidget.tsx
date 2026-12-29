"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "./ChatWidget.module.css";

type Message = { role: "user" | "assistant"; content: string };

/** The parts of the Tawk.to live chat API used here. */
type Tawk = {
  onLoad?: () => void;
  onChatMinimized?: () => void;
  onChatEnded?: () => void;
  onChatMessageAgent?: () => void;
  hideWidget?: () => void;
  showWidget?: () => void;
  maximize?: () => void;
  isChatOngoing?: () => boolean;
};
declare global {
  interface Window {
    Tawk_API?: Tawk;
  }
}

const STORAGE_KEY = "promo-chat";
const WHATSAPP = "https://wa.me/919211990110";
/** Within the limits in /api/chat. Odd, so that the first message sent is the visitor's. */
const MAX_SENT = 23;
const MAX_CHARS = 1000;

const FAILED = "The reply did not come through. Please send it again, or WhatsApp us.";
const TOO_MANY = "You have sent many messages. Please wait a few minutes, or WhatsApp us.";

const SUGGESTIONS = [
  "Which service is right for me?",
  "I need a website",
  "Leads kaise badhayein?",
  "Get a free quote",
];

const LINK_OR_BOLD = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** Turns the links and bold text in one line of a reply into elements. */
function inline(line: string, onNavigate: () => void): ReactNode[] {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const match of line.matchAll(LINK_OR_BOLD)) {
    const [whole, label, href, bold] = match;
    parts.push(line.slice(end, match.index));
    end = match.index + whole.length;
    if (bold) {
      parts.push(<strong key={end}>{bold}</strong>);
    } else if (/^\/(?!\/)/.test(href)) {
      parts.push(
        <Link key={end} href={href} onClick={onNavigate}>
          {label}
        </Link>,
      );
    } else if (href === WHATSAPP || /^(tel|mailto):/.test(href)) {
      parts.push(
        <a key={end} href={href} target="_blank" rel="noopener">
          {label}
        </a>,
      );
    } else {
      parts.push(label);
    }
  }
  parts.push(line.slice(end));
  return parts;
}

function Reply({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  return text
    .split("\n")
    .filter((line) => line.trim())
    .map((line, i) => {
      const item = line.match(/^\s*[-*•]\s+(.*)/);
      return (
        <span key={i} className={item ? styles.item : styles.line}>
          {inline(item ? item[1] : line, onNavigate)}
        </span>
      );
    });
}

/** AI assistant on every site page. "Talk to our team" hands over to the Tawk.to live chat. */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  /** True while the Tawk.to live chat is in use; its own bubble then replaces ours. */
  const [withTeam, setWithTeam] = useState(false);
  const restored = useRef(false);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  // Tawk.to calls these once its script has loaded.
  useEffect(() => {
    const tawk = (window.Tawk_API ??= {});
    const toTeam = () => {
      tawk.showWidget?.();
      setWithTeam(true);
      setOpen(false);
    };
    const toAssistant = () => {
      tawk.hideWidget?.();
      setWithTeam(false);
    };
    const settle = () => (tawk.isChatOngoing?.() ? toTeam() : toAssistant());
    tawk.onLoad = settle;
    tawk.onChatMinimized = settle;
    tawk.onChatEnded = toAssistant;
    tawk.onChatMessageAgent = toTeam;
  }, []);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, open, error]);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  const openChat = () => {
    if (!restored.current) {
      restored.current = true;
      try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]");
        if (Array.isArray(saved)) setMessages(saved);
      } catch {
        // Storage is blocked or unreadable: start a new chat.
      }
    }
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };

  /** On phones the chat covers the page, so following a link closes it. */
  const onNavigate = () => {
    if (window.matchMedia("(max-width: 600px)").matches) setOpen(false);
  };

  const talkToTeam = () => {
    const tawk = window.Tawk_API;
    if (!tawk?.maximize) {
      window.open(WHATSAPP, "_blank", "noopener");
      return;
    }
    tawk.showWidget?.();
    tawk.maximize();
    setWithTeam(true);
    setOpen(false);
  };

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const history: Message[] = [...messages, { role: "user", content }];
    setMessages(history);
    setDraft("");
    setError("");
    setBusy(true);

    let failure = FAILED;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-MAX_SENT) }),
      });
      if (res.status === 429) failure = TOO_MANY;
      if (!res.ok || !res.body) throw new Error(`Chat request failed: ${res.status}`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: reply }]);
      }
      try {
        const all = [...history, { role: "assistant", content: reply }];
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      } catch {
        // The chat still works; it just will not survive a reload.
      }
    } catch {
      // Put the question back in the box so that it can be sent again.
      setMessages(messages);
      setDraft(content);
      setError(failure);
    } finally {
      setBusy(false);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // isComposing: Enter is choosing a word in a Hindi or other input keyboard.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(draft);
    }
  };

  const waiting = busy && messages.at(-1)?.role === "user";

  return (
    <>
      <button
        ref={launcher}
        type="button"
        className={styles.launcher}
        data-open={open}
        hidden={withTeam}
        aria-label={open ? "Close chat" : "Chat with our AI assistant"}
        aria-expanded={open}
        onClick={open ? close : openChat}
      >
        <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-comment-dots"} aria-hidden="true"></i>
      </button>

      {open && (
        <section
          className={styles.panel}
          role="dialog"
          aria-label="Chat with Promo Assistant"
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <header className={styles.head}>
            <span className={styles.face}>
              <i className="fa-solid fa-robot" aria-hidden="true"></i>
            </span>
            <span className={styles.title}>
              <strong>Promo Assistant</strong>
              <small>AI assistant</small>
            </span>
            <button type="button" className={styles.team} onClick={talkToTeam}>
              <i className="fa-solid fa-headset" aria-hidden="true"></i> Talk to our team
            </button>
            <button type="button" className={styles.close} aria-label="Close chat" onClick={close}>
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </header>

          <div className={styles.list} ref={list} role="log" aria-busy={busy}>
            <div className={styles.bot}>
              <span className={styles.line}>
                Hi! 👋 Ask me about our services, in English, Hindi or Hinglish.
              </span>
            </div>
            {messages.map((message, i) => (
              <div key={i} className={message.role === "user" ? styles.user : styles.bot}>
                {message.role === "user" ? (
                  message.content
                ) : (
                  <Reply text={message.content} onNavigate={onNavigate} />
                )}
              </div>
            ))}
            {waiting && (
              <div className={`${styles.bot} ${styles.typing}`} role="img" aria-label="Typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}
            {messages.length === 0 && !error && (
              <div className={styles.suggestions}>
                {SUGGESTIONS.map((text) => (
                  <button key={text} type="button" onClick={() => send(text)}>
                    {text}
                  </button>
                ))}
              </div>
            )}
            {error && (
              <p className={styles.error} role="alert">
                {error}{" "}
                <a href={WHATSAPP} target="_blank" rel="noopener">
                  Open WhatsApp
                </a>
              </p>
            )}
          </div>

          <form
            className={styles.form}
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
          >
            <textarea
              ref={input}
              rows={1}
              value={draft}
              maxLength={MAX_CHARS}
              placeholder="Type your message"
              aria-label="Your message"
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={onKeyDown}
            />
            <button type="submit" aria-label="Send" disabled={busy || !draft.trim()}>
              <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
            </button>
          </form>
          <p className={styles.note}>
            AI can make mistakes. Details you share may be sent to our team.{" "}
            <Link href="/privacy-policy" onClick={onNavigate}>
              Privacy
            </Link>
          </p>
        </section>
      )}
    </>
  );
}
