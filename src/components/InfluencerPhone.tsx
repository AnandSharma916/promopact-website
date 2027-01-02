import type { CSSProperties } from "react";
import styles from "./InfluencerPhone.module.css";

/** Rikaya pictures shown on the phone, one after another. */
const SLIDES = [
  "/img/packaging/rikaya-tube-natural-black.webp",
  "/img/packaging/rikaya-box-medium-brown.webp",
  "/img/packaging/rikaya-tube-dark-brown.webp",
  "/img/packaging/rikaya-box-natural-black.webp",
];

/** Creators from the Rikaya campaign; their reels are in InfluencerShowcase. */
const CREATORS = [
  { handle: "amay_tyagi2024", topic: "A family's favourite", icon: "fa-solid fa-house-user" },
  { handle: "skindoc_jyotsna", topic: "A doctor's advice", icon: "fa-solid fa-user-doctor" },
];

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Hero mockup: Rikaya's feed on a phone, the creators beside it, and hearts floating up. */
export function InfluencerPhone() {
  return (
    <div
      className={styles.stage}
      role="img"
      aria-label={`Rikaya Care on a phone, with creators ${CREATORS.map((c) => `@${c.handle}`).join(" and ")}`}
    >
      <div className={styles.glow}></div>
      <div className={styles.phone}>
        <div className={styles.screen}>
          {SLIDES.map((src, i) => {
            const label = src.split("/").pop()!.replace(/\.webp$/, "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
            return (
              <img key={src} className={styles.slide} style={order(i)} src={src} alt={label} title={label} />
            );
          })}
          <div className={styles.bars}>
            {SLIDES.map((src, i) => (
              <span key={src} style={order(i)}></span>
            ))}
          </div>
          <div className={styles.actions}>
            <i className="fa-solid fa-heart"></i>
            <i className="fa-regular fa-comment"></i>
            <i className="fa-regular fa-paper-plane"></i>
            <i className="fa-regular fa-bookmark"></i>
          </div>
          <div className={styles.brand}>
            <img src="/img/social-work/rikaya-logo.webp" alt="Rikaya Care logo" title="Rikaya Care" />
            <span>
              <strong>rikayacare</strong>
              <small>Natural hair colour</small>
            </span>
          </div>
        </div>
      </div>

      {CREATORS.map(({ handle, topic, icon }) => (
        <div key={handle} className={styles.creator}>
          <span className={styles.avatar}>
            <i className={icon}></i>
          </span>
          <span>
            <strong>{topic}</strong>
            <small>@{handle}</small>
          </span>
        </div>
      ))}

      <div className={styles.hearts}>
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} className="fa-solid fa-heart" style={order(i)}></i>
        ))}
      </div>
    </div>
  );
}
