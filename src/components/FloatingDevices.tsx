import type { CSSProperties } from "react";
import styles from "./FloatingDevices.module.css";

type Props = {
  /** Back to front. All layers have the same size. */
  layers: string[];
  alt: string;
  /** Keeps the first layer still, for a backdrop. */
  backdrop?: boolean;
  loading?: "lazy" | "eager";
  style?: CSSProperties;
};

/** Device mockup whose devices keep floating, each at its own pace. */
export function FloatingDevices({ layers, alt, backdrop, loading, style }: Props) {
  return (
    <div className={styles.stage} style={style} role="img" aria-label={alt}>
      {layers.map((src, i) => (
        <img
          key={src}
          className={backdrop && i === 0 ? `${styles.layer} ${styles.still}` : styles.layer}
          src={src}
          alt={alt}
          title={alt}
          loading={loading}
        />
      ))}
    </div>
  );
}
