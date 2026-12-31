"use client";

import { useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/serviceWork";
import styles from "./WorkSlideshow.module.css";

const INTERVAL_MS = 3000;

/** Service-card pictures of client work that keep changing while the card is on screen. */
export function WorkSlideshow({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  // The later slides download only once the card has been on screen.
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval>;
    const onScreen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      setSeen(true);
      timer = setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL_MS);
    });
    onScreen.observe(box.current!);
    return () => {
      onScreen.disconnect();
      clearInterval(timer);
    };
  }, [slides.length]);

  return (
    <div ref={box} className={styles.box}>
      {slides.map(
        (slide, i) =>
          (i === 0 || seen) && (
            <div
              key={i}
              className={i === active ? `${styles.slide} ${styles.active}` : styles.slide}
              aria-hidden={i !== active}
            >
              {slide.length === 2 && (
                <img className={styles.backdrop} src={slide[0].src} alt="" loading="lazy" />
              )}
              {slide.map(({ src, alt }) => (
                <img
                  key={src}
                  className={slide.length === 2 ? styles.half : styles.full}
                  src={src}
                  alt={alt}
                  loading="lazy"
                />
              ))}
            </div>
          ),
      )}
    </div>
  );
}
