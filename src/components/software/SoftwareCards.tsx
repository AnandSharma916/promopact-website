import Link from "next/link";
import type { CSSProperties } from "react";
import { softwareHref, type Software } from "@/lib/software";
import styles from "@/app/(site)/software/software.module.css";

export function SoftwareCards({ items }: { items: Software[] }) {
  return (
    <div className={styles.cards}>
      {items.map((item, i) => (
        <Link
          key={item.slug}
          href={softwareHref(item.slug)}
          className={styles.productCard}
          data-reveal
          style={
            {
              "--a": item.colors[0],
              "--b": item.colors[1],
              "--delay": `${(i % 3) * 0.1}s`,
            } as CSSProperties
          }
        >
          <span className={styles.icon}>
            <i className={item.icon} aria-hidden="true"></i>
          </span>
          <h3>{item.label}</h3>
          <p>{item.tagline}</p>
          <span className={styles.more}>
            Learn more <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </span>
        </Link>
      ))}
    </div>
  );
}
