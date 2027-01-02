import type { CSSProperties } from "react";
import styles from "./VisionScene.module.css";

/** Client work, one array per moving row. Websites are wide, everything else is a tall post. */
const ROWS = [
  ["hero/site-light-hut", "social-work/x-guard-1", "hero/site-kinny", "social-work/rikaya-2", "hero/site-jyoti", "social-work/mediplus-1", "hero/site-rupika", "social-work/light-hut-4"],
  ["social-work/rikaya-1", "hero/site-x-guard", "social-work/light-hut-1", "hero/site-rikaya", "packaging/rikaya-box-dark-brown", "hero/site-janson", "social-work/x-guard-3", "hero/site-apl"],
  ["hero/site-vartitva", "social-work/mediplus-4", "hero/site-ganpati", "social-work/x-guard-5", "hero/site-startech", "social-work/rikaya-6", "hero/site-light-hut", "social-work/light-hut-5"],
];

const LINES = [
  { need: "Sab kuchh hai, bas website nahi?", answer: "Aa jao, bana denge." },
  { need: "Page hai, par post nahi?", answer: "Aa jao, chala denge." },
  { need: "Kaam achha, par Google par nahi?", answer: "Aa jao, dikha denge." },
];

/** Rows of client work that never stop moving, behind lines that take turns. Fills its parent. */
export function VisionScene() {
  return (
    <div className={styles.scene} role="img" aria-label={LINES.map((l) => `${l.need} ${l.answer}`).join(" ")}>
      <div className={styles.wall}>
        {ROWS.map((files, row) => (
          <div key={row} className={styles.row}>
            {/* Rendered twice for a seamless loop. */}
            {[...files, ...files].map((file, i) => {
              const label = file.split("/").pop()!.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
              return (
                <span key={i} className={file.startsWith("hero/site") ? `${styles.tile} ${styles.site}` : styles.tile}>
                  <img src={`/img/${file}.webp`} alt={`Promopact client work - ${label}`} title={`Promopact client work - ${label}`} loading="lazy" />
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div className={styles.shade}></div>
      <div className={styles.lines}>
        {LINES.map(({ need, answer }, i) => (
          <p key={need} style={{ "--i": i } as CSSProperties}>
            {need}
            <strong>{answer}</strong>
          </p>
        ))}
      </div>
    </div>
  );
}
