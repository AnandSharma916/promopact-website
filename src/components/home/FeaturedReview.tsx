"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./FeaturedReview.module.css";

/** Pankaj Jain's Google review, word for word. */
const REVIEW = [
  "After working with many agencies I was disappointed as no agency was even halfway to their commitments. I came to know about promopact marketing through a friend and gave it a try.",
  "Promopact is thoroughly professional and committed for work. Each and every single details has been communicated to me and delivered more than commitment. www rupikastore.com is my site which has been redesigned by marketed through meta ads by promopact. I am getting satisfactory results and scaling day by day.",
  "Highly recommended. Thank you team promopact and Ashish ji",
];

/** The review's words, numbered so they can light up in reading order. */
const LINES = REVIEW.map((line, i) => {
  const before = REVIEW.slice(0, i).join(" ").split(" ").filter(Boolean).length;
  return line.split(" ").map((word, j) => ({ word, order: before + j }));
});

const order = (value: number) => ({ "--i": value }) as CSSProperties;

export function FeaturedReview() {
  const card = useRef<HTMLElement>(null);

  // The review and the bars each play when they come into view, and again on the next visit.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio, isIntersecting } of entries) {
          const part = target as HTMLElement;
          if (intersectionRatio >= 0.25) part.dataset.play = "on";
          else if (!isIntersecting) part.dataset.play = "off";
        }
      },
      { threshold: [0, 0.25] },
    );
    card.current!.querySelectorAll<HTMLElement>("[data-play]").forEach((part) => observer.observe(part));
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={card} className={styles.card}>
      <a
        className={styles.store}
        href="https://rupikastore.com/"
        target="_blank"
        rel="noopener"
        aria-label="Open rupikastore.com"
      >
        <span className={styles.browser}>
          <span className={styles.bar}>
            <i></i>
            <i></i>
            <i></i>
            <b>rupikastore.com</b>
          </span>
          <span className={styles.screen}>
            <img src="/img/scroll/rupika-desktop.webp" alt="Rupika Store website, redesigned by Promopact" loading="lazy" />
          </span>
        </span>
        <span className={styles.phone}>
          <img src="/img/shopify/rupika-mobile.webp" alt="Rupika Store on a phone" loading="lazy" />
        </span>
        <span className={styles.coin} aria-hidden="true">
          <img src="/img/reviews/coin-a.webp" alt="" loading="lazy" />
          <img src="/img/reviews/coin-b.webp" alt="" loading="lazy" />
        </span>
      </a>

      <div className={styles.review} data-play="">
        <div className={styles.rating}>
          <span role="img" aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((star) => (
              <i key={star} className="fa-solid fa-star" style={order(star)}></i>
            ))}
          </span>
          <small>
            <i className="fa-brands fa-google" aria-hidden="true"></i> Google review
          </small>
        </div>
        <blockquote>
          {LINES.map((words, i) => (
            <p key={i}>
              {words.map(({ word, order: at }) => (
                <span key={at} style={order(at)}>
                  {word}{" "}
                </span>
              ))}
            </p>
          ))}
        </blockquote>
        <figcaption>
          <span className={styles.avatar} aria-hidden="true">PJ</span>
          <span>
            <strong>Pankaj Jain</strong>
            Rupika Store
          </span>
        </figcaption>
      </div>

      {/* His own words, drawn as two bars against the promise. */}
      <div className={styles.meter} data-play="">
        <div className={styles.row}>
          <span>Other agencies</span>
          <div className={styles.rail}>
            <div className={styles.short}></div>
          </div>
          <em>“no agency was even halfway”</em>
        </div>
        <div className={styles.row}>
          <span>Promopact</span>
          <div className={styles.rail}>
            <div className={styles.full}></div>
          </div>
          <em>“delivered more than commitment”</em>
        </div>
        <div className={styles.promise} aria-hidden="true">
          <b>Commitment</b>
        </div>
      </div>
    </figure>
  );
}
