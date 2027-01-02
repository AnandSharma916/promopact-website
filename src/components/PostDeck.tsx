"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { SOCIAL_WORK } from "@/lib/socialWork";
import styles from "./PostDeck.module.css";

const INTERVAL_MS = 2800;

/** Rikaya is left out: its work is already shown in many other places. */
const CLIENTS = SOCIAL_WORK.filter(({ file }) => file !== "rikaya");

/** One post from every client, then the next one from each. */
const POSTS = [1, 2, 3, 4, 5, 6].flatMap((number) =>
  CLIENTS.map((work) => ({
    work,
    src: `/img/social-work/${work.file}-${number}.webp`,
    alt: `${work.name} post: ${work.posts[number - 1]}`,
  })),
);

/** Where a post stands: 0 in front, -1 and 1 beside it, -2 and 2 behind those, the rest at the back. */
const place = (i: number, active: number) => {
  const steps = (i - active + POSTS.length) % POSTS.length;
  return steps > POSTS.length / 2 ? steps - POSTS.length : steps;
};

/** Service-card carousel of client posts that turns while the card is on screen. */
export function PostDeck() {
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval>;
    const onScreen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => setActive((i) => (i + 1) % POSTS.length), INTERVAL_MS);
    });
    onScreen.observe(box.current!);
    return () => {
      onScreen.disconnect();
      clearInterval(timer);
    };
  }, []);

  const { work } = POSTS[active];
  return (
    <div ref={box} className={styles.deck} style={{ "--tint": work.color } as CSSProperties}>
      {POSTS.map(({ src, alt }, i) => {
        const at = place(i, active);
        // A post joins at the back, hidden, one turn before it shows.
        if (Math.abs(at) > 3) return null;
        return (
          <img
            key={src}
            className={styles.post}
            data-at={at}
            src={src}
            alt={alt}
            title={alt}
            aria-hidden={at !== 0}
            loading="lazy"
          />
        );
      })}
      <div key={active} className={styles.caption}>
        <strong>{work.name}</strong>
        <span>{work.industry}</span>
      </div>
    </div>
  );
}
