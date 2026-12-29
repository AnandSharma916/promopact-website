"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { SERVICES } from "@/lib/services";

type Recaptcha = {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, options: { sitekey: string }) => number;
  getResponse: (widget?: number) => string;
  reset: (widget?: number) => void;
};
declare global {
  interface Window {
    grecaptcha?: Recaptcha;
  }
}

type Toast = { message: string; type: "success" | "error" };

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

const FIELDS = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "companyName", label: "Company name", type: "text", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "mobile", label: "Mobile number", type: "tel", autoComplete: "tel" },
];

/** Sent to the inbox as "Product/Service". */
const INTERESTS = [...SERVICES.map(({ label }) => label), "Business Software", "Not sure yet"];

export function ContactForm() {
  const captchaBox = useRef<HTMLDivElement>(null);
  const widget = useRef<number>(undefined);
  const [captchaMissing, setCaptchaMissing] = useState(false);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const renderCaptcha = () => {
    window.grecaptcha?.ready(() => {
      if (captchaBox.current && !captchaBox.current.hasChildNodes()) {
        widget.current = window.grecaptcha?.render(captchaBox.current, { sitekey: SITE_KEY });
      }
    });
  };

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const hasToken = widget.current !== undefined && window.grecaptcha?.getResponse(widget.current);
    setCaptchaMissing(!hasToken);
    if (!hasToken) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      const data: { status: string; message: string } = await res.json();
      const ok = data.status === "success";
      setToast({ message: data.message, type: ok ? "success" : "error" });
      if (ok) form.reset();
    } catch {
      setToast({
        message: "Something went wrong. Please try again or call +91-9211990110.",
        type: "error",
      });
    } finally {
      window.grecaptcha?.reset(widget.current);
      setSending(false);
    }
  };

  return (
    <>
      <form id="contactPageForm" method="post" onSubmit={onSubmit}>
        <div className="ct-fields">
          {FIELDS.map(({ name, label, type, autoComplete }) => (
            <div key={name}>
              <label htmlFor={name}>{label}</label>
              <input type={type} id={name} name={name} autoComplete={autoComplete} required />
            </div>
          ))}
        </div>
        <fieldset className="ct-services">
          <legend>What do you need help with?</legend>
          <div>
            {INTERESTS.map((interest) => (
              <label key={interest}>
                <input type="radio" name="productService" value={interest} required />
                <span>{interest}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label htmlFor="message">Your message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your business and goals"
          required
        ></textarea>
        <div className="captcha-group">
          <div className="g-recaptcha" ref={captchaBox}></div>
          <div
            className="captcha-error"
            role="alert"
            style={{ display: captchaMissing ? "block" : "none" }}
          >
            Please verify that you are not a robot.
          </div>
        </div>
        <button type="submit" className="ct-button" disabled={sending}>
          {sending ? "Sending..." : "Send Message"}{" "}
          <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
        </button>
      </form>

      <div
        id="toast"
        role="status"
        className={toast?.type}
        style={{ display: toast ? "block" : "none" }}
      >
        {toast?.message}
      </div>

      <Script
        src="https://www.google.com/recaptcha/api.js?render=explicit"
        onReady={renderCaptcha}
      />
    </>
  );
}
