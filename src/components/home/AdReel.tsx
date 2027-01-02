import type { CSSProperties } from "react";
import { SOCIAL_WORK } from "@/lib/socialWork";
import styles from "./AdReel.module.css";

/**
 * Two posts side by side: the client's `file` in SOCIAL_WORK and the numbers of the posts.
 * AdReel.module.css is timed for these nine slides and Promopact's own.
 */
const PAIRS = (
  [
    ["mediplus", 3, 6],
    ["x-guard", 1, 5],
    ["light-hut", 5, 4],
    ["mediplus", 1, 2],
    ["light-hut", 2, 6],
    ["x-guard", 4, 3],
    ["light-hut", 1, 3],
    ["mediplus", 4, 5],
    ["x-guard", 2, 6],
  ] as const
).map(([client, ...numbers]) => {
  const work = SOCIAL_WORK.find(({ file }) => file === client)!;
  return {
    work,
    posts: numbers.map((n) => ({
      src: `/img/social-work/${client}-${n}.webp`,
      alt: `${work.name}: ${work.posts[n - 1]}`,
    })),
  };
});

const turn = (i: number) => ({ "--i": i }) as CSSProperties;

/** Promopact's own ad, then client creatives, two at a time. HomeEffects scales #innerImg. */
export function AdReel() {
  return (
    <div className={styles.reel}>
      <div className={styles.slide} style={turn(0)}>
        <img
          src="/img/opt/post.webp"
          alt="Promopact ad: a woman reads a newspaper with the headline “Where is the best digital marketing agency?”"
          title="Promopact Digital Marketing Agency"
          id="innerImg"
          loading="lazy"
        />
      </div>
      {PAIRS.map(({ work, posts }, i) => (
        <div key={posts[0].src} className={styles.slide} style={turn(i + 1)}>
          <img className={styles.backdrop} src={posts[0].src} alt={posts[0].alt} title={work.name} loading="lazy" />
          <div className={styles.card}>
            <div className={styles.pair}>
              {posts.map(({ src, alt }) => (
                <img key={src} className={styles.creative} src={src} alt={alt} title={alt} loading="lazy" />
              ))}
            </div>
            <div className={styles.caption}>
              <strong>{work.name}</strong>
              <span>{work.industry}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
