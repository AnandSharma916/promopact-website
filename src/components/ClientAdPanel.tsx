import type { CSSProperties } from "react";
import { SALES } from "@/lib/adWork";
import { SOCIAL_WORK } from "@/lib/socialWork";
import styles from "./ClientAdPanel.module.css";

const { name, handle, industry } = SOCIAL_WORK.find(({ file }) => file === "rikaya")!;

const ADS = [
  { image: "rikaya-sale", alt: "Rikaya ad: winter sale, 50% off" },
  { image: "rikaya-black", alt: "Rikaya ad: the secret to beautiful black hair" },
  { image: "rikaya-care", alt: "Rikaya ad: you deserve haircare that works for you" },
];

/** The ads on top of each other, taking turns. */
function Slides({ decorative = false }: { decorative?: boolean }) {
  return ADS.map(({ image, alt }, turn) => (
    <img
      key={image}
      src={`/img/ads/${image}.webp`}
      alt={alt}
      title={alt}
      loading="lazy"
      fetchPriority={turn === 0 ? "auto" : "low"}
      style={{ "--turn": turn } as CSSProperties}
    />
  ));
}

/** Rikaya Care's own ads looping on a phone, next to what its ads sold. */
export function ClientAdPanel() {
  return (
    <section className={`full-img-section reveal ${styles.panel}`} aria-label={`Ads for ${name}`}>
      <div className={`${styles.slides} ${styles.backdrop}`}>
        <Slides decorative />
      </div>
      <div className={styles.info}>
        <p className={styles.industry}>{industry}</p>
        <p className={styles.client}>{name}</p>
        <p className={styles.figure}>₹{SALES.total.toLocaleString("en-IN")}</p>
        <p>in purchases from its ads, as reported by Meta Ads Manager</p>
      </div>
      <div className={styles.phone}>
        <div className={styles.advertiser}>
          <img src="/img/social-work/rikaya-logo.webp" alt={`${name} logo`} title={name} loading="lazy" />
          <span>
            <strong>{handle}</strong>
            <small>Ad</small>
          </span>
        </div>
        <div className={`${styles.slides} ${styles.screen}`}>
          <Slides />
        </div>
        <div className={styles.button}>
          Shop now <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </div>
      </div>
    </section>
  );
}
