import type { CSSProperties } from "react";
import styles from "./AboutClimb.module.css";

/** Steps from the farthest to the nearest: 0 is under his front foot, 1 is the one being built. */
const STAIRS = [2, 1, 0, -1, -2, -3, -4];

/** Size and height in % of the picture, seconds to cross it, and how far along each one starts. */
const CLOUDS = [
  { size: 34, top: 9, time: 34, start: 0.2, opacity: 0.9 },
  { size: 20, top: 27, time: 52, start: 0.72, opacity: 0.55 },
  { size: 26, top: 2, time: 44, start: 0.52, opacity: 0.65 },
  { size: 16, top: 40, time: 60, start: 0.12, opacity: 0.45 },
];
const NEAR_CLOUDS = [{ size: 46, top: 50, time: 26, start: 0.85, opacity: 0.4 }];

function Clouds({ items }: { items: typeof CLOUDS }) {
  return items.map(({ size, top, time, start, opacity }) => (
    <img
      key={top}
      className={styles.cloud}
      src="/img/about/cloud.webp"
      alt=""
      style={
        {
          width: `${size}%`,
          top: `${top}%`,
          opacity,
          animationDuration: `${time}s`,
          animationDelay: `${-time * start}s`,
        } as CSSProperties
      }
    />
  ));
}

/** The climber from our catalogue: a new step rises, he takes it, and the clouds drift by. */
export function AboutClimb() {
  return (
    <div
      className={styles.scene}
      role="img"
      aria-label="A man climbing stairs that keep building ahead of him, while clouds drift past"
    >
      <div className={styles.stage}>
        <div className={styles.city} />
        <div className={styles.sun} />
        <svg className={styles.orbit} viewBox="0 0 980 965" aria-hidden="true">
          <path d="M58 390C58 320 190 275 400 275S742 320 742 390 610 492 400 492 58 460 58 390Z" />
          <circle r="7" />
        </svg>
        <div className={`${styles.dots} ${styles.dotsPink}`} />
        <div className={styles.dots} />
        <Clouds items={CLOUDS} />
        <div className={styles.track}>
          {STAIRS.map((step) => (
            <div
              key={step}
              className={styles.stair}
              data-step={step}
              style={{ "--step": step } as CSSProperties}
            >
              {step > 0 && (
                <svg className={styles.plan} viewBox="0 0 354 620" aria-hidden="true">
                  <path d="M0 50 250 0 354 17V300M250 0V300" />
                </svg>
              )}
              <img src="/img/about/stair.webp" alt="" />
              {step === 1 && (
                <svg className={styles.glow} viewBox="0 0 354 620" aria-hidden="true">
                  <path d="M0 51 250 1 354 18" />
                </svg>
              )}
            </div>
          ))}
        </div>
        <img
          className={styles.climber}
          src="/img/about/climber.webp"
          alt=""
          fetchPriority="high"
        />
        <Clouds items={NEAR_CLOUDS} />
      </div>
    </div>
  );
}
