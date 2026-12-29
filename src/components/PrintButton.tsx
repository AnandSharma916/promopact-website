"use client";

export function PrintButton() {
  return (
    <button id="print-btn" onClick={() => window.print()}>
      Print Now
    </button>
  );
}
