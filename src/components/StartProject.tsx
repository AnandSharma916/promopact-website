"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { SERVICES } from "@/lib/services";
import { ContactForm } from "./ContactForm";
import styles from "./StartProject.module.css";

type Props = {
  className?: string;
  style?: CSSProperties;
  /** Read out instead of the text, when that does not say enough on its own. */
  label?: string;
  service?: string;
  children: ReactNode;
};

/** The choice in the form for a page of ours, if it is about one service. */
const interest = (path: string) =>
  path.startsWith("/software") ? "Business Software" : SERVICES.find(({ href }) => href === path)?.label;

/**
 * A button that opens the enquiry form in a popup. It stays a link to /contact-us, for new tabs and
 * for visitors without JavaScript. The form starts with the service at `service` (by default the
 * current page) already chosen.
 */
export function StartProject({ className, style, label, service, children }: Props) {
  const pathname = usePathname();
  // Once opened, the popup is only hidden, so closing it does not lose what was typed.
  const [opened, setOpened] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLAnchorElement>(null);
  const popup = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = button.current;
    popup.current!.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  const show = (e: MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setOpened(true);
    setOpen(true);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    if (e.key !== "Tab") return;
    // Keeps Tab inside the popup.
    const stops = popup.current!.querySelectorAll<HTMLElement>("a, button, input, select, textarea");
    const [first, last] = [stops[0], stops[stops.length - 1]];
    const at = document.activeElement;
    if (e.shiftKey && (at === first || at === popup.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && at === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <Link ref={button} href="/contact-us" className={className} style={style} aria-label={label} aria-haspopup="dialog" onClick={show}>
        {children}
      </Link>
      {/* Not a <dialog>: its top layer would cover the reCAPTCHA challenge, which opens in the body. */}
      {opened &&
        createPortal(
          <div
            className={styles.overlay}
            hidden={!open}
            onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
            onKeyDown={onKeyDown}
          >
            <div
              ref={popup}
              className={styles.popup}
              role="dialog"
              aria-modal="true"
              aria-label="Enquiry"
              tabIndex={-1}
            >
              <div className={styles.intro}>
                <h2>Enquiry</h2>
                <p>Tell us about your project. Our team will contact you and suggest the right plan.</p>
                <div className={styles.contact}>
                  <a href="https://wa.me/919211990110" target="_blank" rel="noopener">
                    <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
                  </a>
                  <a href="tel:+919211990110">
                    <i className="fa-solid fa-phone" aria-hidden="true"></i> +91-9211990110
                  </a>
                </div>
              </div>
              <div className={`ct-form-card ${styles.form}`}>
                <ContactForm compact service={interest(service ?? pathname)} />
              </div>
              <button type="button" className={styles.close} aria-label="Close" onClick={() => setOpen(false)}>
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
