import nodemailer from "nodemailer";

const FROM = "info@promopact.in";
const TO = "promopactmarketing@gmail.com";
const BCC = ["promopactmarketing@gmail.com", "anandkpp123@gmail.com", "poojarw09@gmail.com"];

/** Emails an enquiry from the website to the team. Throws when it cannot be sent. */
export async function sendInquiry(mail: { subject: string; text: string; replyTo?: string }) {
  if (!process.env.SMTP_HOST) throw new Error("SMTP_HOST is not set.");
  const port = Number(process.env.SMTP_PORT || 465);
  await nodemailer
    .createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
    .sendMail({ from: { name: "Promopact Website", address: FROM }, to: TO, bcc: BCC, ...mail });
}
