"use client";

import { useEffect } from "react";

const DESKTOP_WIDTH = 1024;

/** Glow that trails the pointer (#glowCircle) and 3D tilt of the hero image (#tiltImage). */
export function MouseEffects({ glow }: { glow: "position" | "transform" }) {
  useEffect(() => {
    const circle = document.getElementById("glowCircle");
    const tilt = document.getElementById("tiltImage");
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (tilt && window.innerWidth > DESKTOP_WIDTH) {
        const x = (window.innerWidth / 2 - e.clientX) / 25;
        const y = (window.innerHeight / 2 - e.clientY) / 25;
        tilt.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
      }
    };

    const follow = () => {
      if (!circle) return;
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      if (glow === "position") {
        circle.style.left = `${current.x}px`;
        circle.style.top = `${current.y}px`;
      } else {
        circle.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(follow);
    };

    document.addEventListener("mousemove", onMove);
    if (glow === "position" || window.innerWidth > DESKTOP_WIDTH) follow();
    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [glow]);

  return null;
}
