"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import { createPortal } from "react-dom";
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

/**
 * `compact` asks for the service in a dropdown, for places with less room. `service` is the one
 * of INTERESTS that is already chosen there.
 */
export function ContactForm({ compact = false, service = "" }: { compact?: boolean; service?: string }) {
  // A page can hold two forms: its own and the one in the StartProject popup.
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [near, setNear] = useState(false);
  const captchaBox = useRef<HTMLDivElement>(null);
  const widget = useRef<number>(undefined);
  const [captchaMissing, setCaptchaMissing] = useState(false);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [thankYouOpen, setThankYouOpen] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  // reCAPTCHA is heavy, so it loads only when the visitor gets close to the form.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(formRef.current!);
    return () => observer.disconnect();
  }, []);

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
      const formData = new FormData(form);
      const res = await fetch("/api/contact", { method: "POST", body: formData });
      const data: { status: string; message: string } = await res.json();
      const ok = data.status === "success";
      setToast({ message: data.message, type: ok ? "success" : "error" });
      if (ok) {
        const text = [
          `Name: ${formData.get("name") ?? ""}`,
          `Company: ${formData.get("companyName") ?? ""}`,
          `Email: ${formData.get("email") ?? ""}`,
          `Mobile: ${formData.get("mobile") ?? ""}`,
          `Service: ${formData.get("productService") ?? ""}`,
          `Message: ${formData.get("message") ?? ""}`,
        ].join("\n");
        window.open(
          `https://wa.me/919211990110?text=${encodeURIComponent(text)}`,
          "_blank",
          "noopener,noreferrer",
        );
        form.reset();
        setThankYouOpen(true);
      }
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
      <form ref={formRef} id="contactPageForm" method="post" onSubmit={onSubmit}>
        <div className="ct-fields">
          {FIELDS.map(({ name, label, type, autoComplete }) => (
            <div key={name}>
              <label htmlFor={id + name}>{label}</label>
              <input type={type} id={id + name} name={name} autoComplete={autoComplete} required />
            </div>
          ))}
        </div>
        {compact ? (
          <div className="ct-select">
            <label htmlFor={`${id}productService`}>What do you need help with?</label>
            <select id={`${id}productService`} name="productService" defaultValue={service} required>
              <option value="" disabled>
                Choose a service
              </option>
              {INTERESTS.map((interest) => (
                <option key={interest}>{interest}</option>
              ))}
            </select>
          </div>
        ) : (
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
        )}
        <label htmlFor={`${id}message`}>Your message</label>
        <textarea
          id={`${id}message`}
          name="message"
          rows={compact ? 3 : 4}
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

      {near && (
        <Script
          src="https://www.google.com/recaptcha/api.js?render=explicit"
          onReady={renderCaptcha}
        />
      )}
      {thankYouOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}thankyou-title`}
            onClick={() => setThankYouOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 3000,
              display: "grid",
              placeItems: "center",
              padding: "20px",
              background: "rgba(20, 10, 28, 0.65)",
              backdropFilter: "blur(4px)",
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "420px",
                padding: "32px 28px",
                borderRadius: "20px",
                background: "#fff",
                color: "#2b2330",
                textAlign: "center",
                boxShadow: "0 24px 60px rgba(20, 0, 30, 0.35)",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  margin: "0 auto 16px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #c2185b, #7b1fa2)",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "1.6rem",
                }}
                aria-hidden="true"
              >
                ✓
              </div>
              <h3 id={`${id}thankyou-title`} style={{ margin: "0 0 10px", fontSize: "1.5rem" }}>
                Thank You!
              </h3>
              <p style={{ margin: "0 0 22px", color: "#5d5566", lineHeight: 1.55 }}>
                Your enquiry has been submitted successfully. Our team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setThankYouOpen(false)}
                style={{
                  padding: "11px 28px",
                  border: 0,
                  borderRadius: "99px",
                  background: "linear-gradient(135deg, #c2185b, #7b1fa2)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
