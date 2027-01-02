"use client";

import { useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/serviceWork";
import styles from "./WorkSlideshow.module.css";

const INTERVAL_MS = 3000;

/** Service-card pictures of client work that keep changing while the card is on screen. */
export function WorkSlideshow({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  // How many slides are on the page. Once the card is on screen, each downloads one turn early.
  const [ready, setReady] = useState(1);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval>;
    const onScreen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      setReady((n) => Math.max(n, 2));
      timer = setInterval(() => {
        setActive((i) => (i + 1) % slides.length);
        setReady((n) => Math.min(n + 1, slides.length));
      }, INTERVAL_MS);
    });
    onScreen.observe(box.current!);
    return () => {
      onScreen.disconnect();
      clearInterval(timer);
    };
  }, [slides.length]);

  return (
    <div ref={box} className={styles.box}>
      {slides.slice(0, ready).map((slide, i) => (
        <div
          key={i}
          className={i === active ? `${styles.slide} ${styles.active}` : styles.slide}
          aria-hidden={i !== active}
        >
          {slide.length === 2 && (
            <img className={styles.backdrop} src={slide[0].src} alt={slide[0].alt} title={slide[0].alt} loading="lazy" />
          )}
          {slide.map(({ src, alt }) => (
            <img
              key={src}
              className={slide.length === 2 ? styles.half : styles.full}
              src={src}
              alt={alt}
              title={alt}
              loading="lazy"
            />
          ))}
        </div>
      ))}
    </div>
  );
}
