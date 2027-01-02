"use client";

import { useState, type CSSProperties } from "react";
import styles from "./ScrollingShot.module.css";

type Props = {
  /** A tall picture of a page. One that is only a screen high stays still. */
  src: string;
  alt: string;
  /** Seconds from the top to the bottom. */
  seconds?: number;
  loading?: "lazy" | "eager";
};

/** A website that keeps scrolling up and down inside its parent, which sets the size. */
export function ScrollingShot({ src, alt, seconds = 24, loading }: Props) {
  // Height of the picture for a width of 1. It starts to scroll once this is known.
  const [ratio, setRatio] = useState(0);
  const measure = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth) setRatio(img.naturalHeight / img.naturalWidth);
  };

  return (
    <div className={styles.window}>
      <img
        // Catches pictures that finished loading before React took over the page.
        ref={measure}
        onLoad={(e) => measure(e.currentTarget)}
        className={ratio ? `${styles.page} ${styles.running}` : styles.page}
        src={src}
        alt={alt}
        title={alt}
        loading={loading}
        style={{ "--seconds": `${seconds}s`, "--ratio": ratio } as CSSProperties}
      />
    </div>
  );
}
