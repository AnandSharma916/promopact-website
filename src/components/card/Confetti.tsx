"use client";

import { useEffect } from "react";

const COLORS = ["#B01B73", "#511C54", "#FFD700", "#25D366", "#00D2FF", "#FF5376", "#FFFFFF", "#E0258B"];
const PIECES_PER_SIDE = 40;

/** Welcome confetti fired from both bottom corners. */
export function Confetti() {
  useEffect(() => {
    const wrapper = document.createElement("div");
    wrapper.className = "confetti-wrapper";

    for (const side of ["left", "right"] as const) {
      for (let i = 0; i < PIECES_PER_SIDE; i++) {
        const piece = document.createElement("div");
        const size = 8 + Math.random() * 8;
        const drift = (15 + Math.random() * 45) * (side === "left" ? 1 : -1);
        piece.className = "confetti-piece";
        piece.style.cssText = `
          ${side}: ${Math.random() * 8}vw;
          bottom: ${Math.random() * 5}vh;
          background-color: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
          width: ${size}px;
          height: ${size}px;
          border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
          --target-x: ${drift}vw;
          --target-y: ${-(45 + Math.random() * 40)}vh;
          animation: ${side === "left" ? "confettiPopLeft" : "confettiPopRight"} ${2 + Math.random() * 1.5}s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${Math.random() * 0.3}s forwards;
        `;
        wrapper.appendChild(piece);
      }
    }

    document.body.appendChild(wrapper);
    const timer = setTimeout(() => wrapper.remove(), 4500);
    return () => {
      clearTimeout(timer);
      wrapper.remove();
    };
  }, []);

  return null;
}
