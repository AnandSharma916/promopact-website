import type { CSSProperties } from "react";
import { SOCIAL_WORK } from "@/lib/socialWork";
import styles from "./AdReel.module.css";

/** Client creatives, by the client's `file` in SOCIAL_WORK. */
const ADS = [
  { client: "rikaya", src: "/img/ads/rikaya-sale.webp", alt: "Rikaya winter sale, 50% off" },
  { client: "x-guard", src: "/img/social-work/x-guard-1.webp", alt: "X-Guard: luxury looks, everyday protection" },
  { client: "light-hut", src: "/img/social-work/light-hut-5.webp", alt: "Light-Hut: lighting that elevates every moment" },
  { client: "mediplus", src: "/img/social-work/mediplus-1.webp", alt: "Mediplus: engineered for smooth cannulation" },
].map((ad) => ({ ...ad, work: SOCIAL_WORK.find(({ file }) => file === ad.client)! }));

const turn = (i: number) => ({ "--i": i }) as CSSProperties;

/** Promopact's own ad, then client creatives, one after another. HomeEffects scales #innerImg. */
export function AdReel() {
  return (
    <div className={styles.reel}>
      <div className={styles.slide} style={turn(0)}>
        <img
          src="/img/opt/post.webp"
          alt="Promopact ad: a woman reads a newspaper with the headline “Where is the best digital marketing agency?”"
          id="innerImg"
          loading="lazy"
        />
      </div>
      {ADS.map(({ client, src, alt, work }, i) => (
        <div key={client} className={styles.slide} style={turn(i + 1)}>
          <img className={styles.backdrop} src={src} alt="" loading="lazy" />
          <div className={styles.card}>
            <img className={styles.creative} src={src} alt={alt} loading="lazy" />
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
