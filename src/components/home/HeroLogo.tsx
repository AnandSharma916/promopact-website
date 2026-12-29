"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const SERVICES = [
  { href: "/website-development", icon: "fas fa-code", label: "Websites" },
  { href: "/google-ai-modeling", icon: "fas fa-microchip", label: "AI modeling" },
  { href: "/social-media", icon: "fab fa-instagram", label: "Social media" },
  { href: "/ads-management", icon: "fab fa-google", label: "Ads" },
  { href: "/youtube-management", icon: "fab fa-youtube", label: "YouTube" },
  { href: "/influencer-marketing", icon: "fas fa-bullhorn", label: "Influencers" },
];

/** The two interlocking loops of img/logo.png, as centre lines of a 42-unit stroke. */
const LOOPS = [
  { name: "p", width: 176, height: 111, rx: 55.5, z: -26 },
  { name: "o", width: 112, height: 176, rx: 56, z: 0 },
];
const DEPTH = 26;
const LAYER_GAP = 2;
const LAYERS = DEPTH / LAYER_GAP;

/** Orbit size as a fraction of the stage, and its slant in radians. */
const ORBIT = { rx: 0.43, ry: 0.15, slant: -0.3 };

/**
 * The logo as a 3D object: it sways, leans towards the mouse and can be
 * dragged round, while links to the services circle it. It swings each time
 * `nudge` changes.
 */
export function HeroLogo({ nudge }: { nudge: number }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    speedRef.current.y += 170;
  }, [nudge]);

  useEffect(() => {
    const stage = stageRef.current!;
    const logo = logoRef.current!;
    const chips = [...stage.querySelectorAll<HTMLElement>(".hl-chip")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    const { signal } = controller;

    const lean = { x: 0, y: 0 };
    const leanTarget = { x: 0, y: 0 };
    const spin = { x: 0, y: 0 };
    const speed = speedRef.current;
    let drag: { id: number; x: number; y: number } | null = null;
    let hold = false;
    let time = 0;
    let orbit = 0;
    let last = 0;
    let frame = 0;

    const draw = () => {
      const size = stage.clientWidth;
      const rotateY = -24 + Math.sin(time * 0.8) * 20 + lean.x + spin.y;
      const rotateX = 8 + Math.sin(time * 0.6) * 5 + lean.y + spin.x;
      const bob = Math.sin(time * 1.2) * size * 0.012;
      logo.style.transform = `translateY(${bob}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

      chips.forEach((chip, i) => {
        const angle = orbit + (i / chips.length) * Math.PI * 2;
        const x = Math.cos(angle) * ORBIT.rx * size;
        const y = Math.sin(angle) * ORBIT.ry * size;
        const px = x * Math.cos(ORBIT.slant) - y * Math.sin(ORBIT.slant);
        const py = x * Math.sin(ORBIT.slant) + y * Math.cos(ORBIT.slant);
        const near = Math.sin(angle);
        chip.style.transform = `translate(-50%, -50%) translate(${px}px, ${py}px) scale(${0.88 + near * 0.2})`;
        chip.style.zIndex = near > 0 ? "3" : "1";
      });
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!still.matches) {
        time += dt;
        if (!hold) orbit += dt * 0.35;
        const ease = 1 - Math.exp(-dt * 5);
        lean.x += (leanTarget.x - lean.x) * ease;
        lean.y += (leanTarget.y - lean.y) * ease;
      }
      if (!drag) {
        // Coast after a throw, then settle on the nearest front-facing turn.
        const rest = Math.round((spin.y + speed.y * 0.3) / 360) * 360;
        speed.y += ((rest - spin.y) * 9 - speed.y * 3.5) * dt;
        speed.x += (-spin.x * 9 - speed.x * 3.5) * dt;
        spin.y += speed.y * dt;
        spin.x += speed.x * dt;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const onScreen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    onScreen.observe(stage);

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        leanTarget.x = (e.clientX / window.innerWidth - 0.5) * 36;
        leanTarget.y = (0.5 - e.clientY / window.innerHeight) * 24;
      },
      { signal },
    );

    let movedAt = 0;
    stage.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0 || (e.target as Element).closest(".hl-chip")) return;
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
        speed.x = speed.y = 0;
        movedAt = e.timeStamp;
        stage.setPointerCapture(e.pointerId);
      },
      { signal },
    );
    stage.addEventListener(
      "pointermove",
      (e) => {
        if (drag?.id !== e.pointerId) return;
        const dt = Math.max((e.timeStamp - movedAt) / 1000, 0.008);
        const dy = (e.clientX - drag.x) * 0.6;
        const dx = (drag.y - e.clientY) * 0.4;
        spin.y += dy;
        spin.x = Math.max(-50, Math.min(50, spin.x + dx));
        speed.y = Math.max(-900, Math.min(900, dy / dt));
        speed.x = 0;
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
        movedAt = e.timeStamp;
      },
      { signal },
    );
    const release = (e: PointerEvent) => {
      if (drag?.id !== e.pointerId) return;
      if (e.timeStamp - movedAt > 100) speed.y = 0;
      drag = null;
    };
    stage.addEventListener("pointerup", release, { signal });
    stage.addEventListener("pointercancel", release, { signal });

    // Hold the icons still while one is being pointed at, so it can be clicked.
    for (const chip of chips) {
      chip.addEventListener("pointerenter", () => (hold = true), { signal });
      chip.addEventListener("pointerleave", () => (hold = false), { signal });
      chip.addEventListener("focus", () => (hold = true), { signal });
      chip.addEventListener("blur", () => (hold = false), { signal });
    }

    return () => {
      controller.abort();
      onScreen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const orbitTransform = `rotate(${(ORBIT.slant * 180) / Math.PI} 50 50)`;
  const [rx, ry] = [ORBIT.rx * 100, ORBIT.ry * 100];

  return (
    <div className="hl-stage" ref={stageRef}>
      <svg className="hl-defs" aria-hidden="true">
        <defs>
          <linearGradient id="hl-face-o" x1="0" y1="0" x2="0.25" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#FFDCEA" />
          </linearGradient>
          <linearGradient id="hl-face-p" x1="0" y1="0.6" x2="1" y2="0.3">
            <stop offset="0" stopColor="#FF9CC4" />
            <stop offset="1" stopColor="#FFE3EF" />
          </linearGradient>
          <linearGradient id="hl-side-o" x1="0" y1="0" x2="0.25" y2="1">
            <stop offset="0" stopColor="#6E1A78" />
            <stop offset="1" stopColor="#8E1150" />
          </linearGradient>
          <linearGradient id="hl-side-p" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7A1150" />
            <stop offset="1" stopColor="#561463" />
          </linearGradient>
        </defs>
      </svg>

      <svg className="hl-orbit hl-orbit-back" viewBox="0 0 100 100" aria-hidden="true">
        <path
          d={`M${50 - rx} 50A${rx} ${ry} 0 0 1 ${50 + rx} 50`}
          transform={orbitTransform}
        />
      </svg>
      <svg className="hl-orbit hl-orbit-front" viewBox="0 0 100 100" aria-hidden="true">
        <path
          d={`M${50 - rx} 50A${rx} ${ry} 0 0 0 ${50 + rx} 50`}
          transform={orbitTransform}
        />
      </svg>

      <div className="hl-scene" aria-hidden="true">
        <div className="hl-logo" ref={logoRef}>
          {LOOPS.map((loop) => (
            <div key={loop.name} className={`hl-loop hl-loop-${loop.name}`}>
              {Array.from({ length: LAYERS + 1 }, (_, i) => {
                const isFace = i === 0 || i === LAYERS;
                const shape = { x: 21, y: 21, width: loop.width, height: loop.height, rx: loop.rx };
                return (
                  <svg
                    key={i}
                    viewBox="0 0 218 218"
                    style={{ transform: `translateZ(${loop.z + i * LAYER_GAP}px)` }}
                  >
                    <rect
                      {...shape}
                      stroke={`url(#hl-${isFace ? "face" : "side"}-${loop.name})`}
                      strokeWidth="42"
                    />
                    {i === LAYERS && (
                      <rect
                        x="4"
                        y="4"
                        width={loop.width + 34}
                        height={loop.height + 34}
                        rx={loop.rx + 17}
                        stroke="#fff"
                        strokeOpacity="0.9"
                        strokeWidth="2"
                      />
                    )}
                  </svg>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {SERVICES.map((s) => (
        <Link key={s.href} href={s.href} className="hl-chip" aria-label={s.label} draggable={false}>
          <i className={s.icon} aria-hidden="true"></i>
          <span>{s.label}</span>
        </Link>
      ))}
    </div>
  );
}
