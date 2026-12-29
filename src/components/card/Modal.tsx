"use client";

import { useEffect, type ReactNode } from "react";

type Props = { open: boolean; onClose: () => void; className?: string; closeId?: string; children: ReactNode };

export function Modal({ open, onClose, className = "", closeId, children }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <div className={open ? "modal show" : "modal"}>
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className={`modal-content ${className}`}>
        <button id={closeId} className="modal-close" aria-label="Close" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        {children}
      </div>
    </div>
  );
}
