import type { CSSProperties } from "react";
import { RIKAYA_COLORS } from "@/lib/rikayaBrand";
import styles from "./BrandKitBox.module.css";

type Piece = { label: string; src?: string };

/** Two sets of three that take turns coming out of the box. A piece without a picture shows the colours. */
const SETS: Piece[][] = [
  [
    { label: "Logo", src: "social-work/rikaya-logo" },
    { label: "Tube", src: "packaging/rikaya-tube-natural-black" },
    { label: "Colours" },
  ],
  [
    { label: "Sale ad", src: "ads/rikaya-sale" },
    { label: "Box", src: "packaging/rikaya-box-dark-brown" },
    { label: "Website", src: "scroll/rikaya-mobile" },
  ],
];

/** Rikaya's brand kit rising out of a box in its own green and gold. */
export function BrandKitBox() {
  return (
    <div
      className={styles.stage}
      role="img"
      aria-label="Rikaya's brand kit coming out of a box: logo, colours, tube, box, sale ad and website."
    >
      <div className={styles.scene}>
        <div className={styles.inside}></div>
        {SETS.map((set, turn) =>
          set.map(({ label, src }, slot) => (
            <div
              key={label}
              className={styles.piece}
              style={{ "--turn": turn, "--slot": slot } as CSSProperties}
            >
              <div className={styles.card}>
                {src ? (
                  <img src={`/img/${src}.webp`} alt={`Rikaya brand kit — ${label}`} title={`Rikaya ${label}`} />
                ) : (
                  <div className={styles.colors}>
                    {RIKAYA_COLORS.map(({ name, value }) => (
                      <span key={name} style={{ background: value }}></span>
                    ))}
                  </div>
                )}
                <span className={styles.label}>{label}</span>
              </div>
            </div>
          )),
        )}
        <div className={styles.front}>
          <img src="/img/social-work/rikaya-logo.webp" alt="Rikaya Care logo" title="Rikaya Care" />
          <span>
            <strong>RIKAYA</strong>
            Brand kit
          </span>
        </div>
      </div>
    </div>
  );
}
