"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Button that briefly confirms the click, then returns to its label. */
export function InquiryButton({ children }: { children: ReactNode }) {
  const [sent, setSent] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = () => {
    clearTimeout(timer.current);
    if (!sent) timer.current = setTimeout(() => setSent(false), 2000);
    setSent(!sent);
  };

  return (
    <button className={sent ? "cta-btn active" : "cta-btn"} onClick={onClick}>
      {sent ? "Inquiry Sent ✓" : children}
    </button>
  );
}
