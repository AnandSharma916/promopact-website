"use client";

import { createContext, use, useId, useState, type ReactNode } from "react";

const FaqContext = createContext<{
  openId: string | null;
  toggle: (id: string) => void;
} | null>(null);

/** Accordion container: only one question is open at a time. */
export function FaqAccordion({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((open) => (open === id ? null : id));
  return (
    <FaqContext value={{ openId, toggle }}>
      <div className="faq-container">{children}</div>
    </FaqContext>
  );
}

export function FaqItem({ children }: { children: ReactNode }) {
  const id = useId();
  const faq = use(FaqContext);
  return (
    <div
      className={faq?.openId === id ? "faq-item active" : "faq-item"}
      onClick={() => faq?.toggle(id)}
    >
      {children}
    </div>
  );
}
