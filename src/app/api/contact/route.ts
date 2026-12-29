import { sendInquiry } from "@/lib/mail";

const EMAIL_PATTERN = /^[^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\]+$/;

const respond = (ok: boolean, message: string) =>
  Response.json({ status: ok ? "success" : "error", message });

async function verifyRecaptcha(token: string, ip?: string): Promise<"ok" | "rejected" | "network"> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error("reCAPTCHA: RECAPTCHA_SECRET_KEY is not set.");
    return "network";
  }
  if (!token) return "rejected";

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(10_000),
    });
    const result = await res.json();
    if (result.success === true) return "ok";
    console.error("reCAPTCHA rejected:", result["error-codes"]);
    return "rejected";
  } catch (error) {
    console.error("reCAPTCHA: could not reach Google siteverify.", error);
    return "network";
  }
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return respond(false, "Invalid form submission.");
  }
  const field = (name: string) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  const captcha = await verifyRecaptcha(field("g-recaptcha-response"), ip);
  if (captcha === "network") {
    return respond(
      false,
      "Could not verify captcha right now. Please try again in a moment, or call +91-9211990110.",
    );
  }
  if (captcha === "rejected") {
    return respond(false, "Captcha verification failed. Please tick the box and try again.");
  }

  const companyName = field("companyName");
  const name = field("name");
  const email = field("email");
  const mobile = field("mobile");
  if (!companyName || !name || !email || !mobile) {
    return respond(false, "Please fill all the required fields.");
  }
  if (!EMAIL_PATTERN.test(email)) {
    return respond(false, "Please enter a valid email address.");
  }

  const time = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" });
  try {
    await sendInquiry({
      replyTo: email,
      subject: `Promopact Marketing Inquiry - ${time}`,
      text: [
        "Email Contact Form Submission:",
        "",
        `Company Name: ${companyName}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Mobile: ${mobile}`,
        `Product/Service: ${field("productService")}`,
        "",
        `Message: ${field("message")}`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Contact form: email could not be sent.", error);
    return respond(false, "Sorry, message could not be sent. Please call us at +91-9211990110.");
  }
  return respond(true, "Thanks! We'll be in touch shortly.");
}
