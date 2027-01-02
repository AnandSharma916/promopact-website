"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { SOCIAL_WORK } from "@/lib/socialWork";
import styles from "./SocialPhone.module.css";

const DIR = "/img/social-work";
const CHANGE_MS = 3500;
const COUNT = SOCIAL_WORK.length;

const logo = (file: string) =>
  file === "rikaya" ? `${DIR}/rikaya-logo.webp` : `/img/clients/${file}.webp`;

/** Instagram mockup that keeps moving from one client's page and posts to the next. */
export function SocialPhone() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setCurrent((i) => (i + 1) % COUNT);
    }, CHANGE_MS);
    return () => clearInterval(timer);
  }, []);

  // The next client is loaded ahead, and the last one stays while it fades out.
  const mounted = (i: number) => [0, 1, COUNT - 1].includes((i - current + COUNT) % COUNT);
  // The client on screen loads before the hidden ones.
  const priority = (i: number) => (i === current ? "high" : "low");
  const layer = (i: number) => (i === current ? `${styles.layer} ${styles.active}` : styles.layer);

  return (
    <div
      className={styles.stage}
      role="img"
      aria-label={`Instagram pages we run for ${SOCIAL_WORK.map((w) => w.name).join(", ")}`}
    >
      <div className={styles.phone}>
        <div className={styles.screen}>
          {SOCIAL_WORK.map(
            (work, i) =>
              mounted(i) && (
                <div
                  key={work.file}
                  className={layer(i)}
                  style={{ "--brand": work.color } as CSSProperties}
                >
                  <div className={styles.profile}>
                    <img src={logo(work.file)} alt={`${work.name} logo`} title={work.name} fetchPriority={priority(i)} />
                    <span>
                      <strong>{work.name}</strong>
                      <small>@{work.handle}</small>
                    </span>
                  </div>
                  <p className={styles.industry}>{work.industry}</p>
                  <div className={styles.feed}>
                    {work.posts.map((post, n) => (
                      <img
                        key={post}
                        src={`${DIR}/${work.file}-${n + 1}.webp`}
                        alt={`${work.name}: ${post}`}
                        title={`${work.name}: ${post}`}
                        fetchPriority={priority(i)}
                      />
                    ))}
                  </div>
                </div>
              ),
          )}
          <div className={styles.message}>
            <i className="fa-solid fa-camera"></i> Send Message
            <i className="fa-regular fa-paper-plane"></i>
          </div>
        </div>
      </div>

      {[0, 1, 2].map((card) => (
        <div key={card} className={styles.card}>
          <div className={styles.post}>
            {SOCIAL_WORK.map(
              (work, i) =>
                mounted(i) && (
                  <img
                    key={work.file}
                    className={layer(i)}
                    src={`${DIR}/${work.file}-${card + 1}.webp`}
                    fetchPriority={priority(i)}
                    alt={`${work.name}: ${work.posts[card]}`}
                    title={`${work.name}: ${work.posts[card]}`}
                  />
                ),
            )}
          </div>
          <div className={styles.actions}>
            <i className="fa-regular fa-heart"></i>
            <i className="fa-regular fa-comment"></i>
            <i className="fa-regular fa-paper-plane"></i>
            <i className="fa-regular fa-bookmark"></i>
          </div>
        </div>
      ))}
    </div>
  );
}
