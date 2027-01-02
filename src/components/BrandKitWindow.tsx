import type { CSSProperties } from "react";
import { RIKAYA_COLORS } from "@/lib/rikayaBrand";
import styles from "./BrandKitWindow.module.css";

/** Tubes in the order they take turns. Each lights up the colour of the same name. */
const TUBES = [
  { shade: "Medium Brown", file: "medium-brown" },
  { shade: "Natural Black", file: "natural-black" },
  { shade: "Dark Brown", file: "dark-brown" },
];

const LOGO_SIZES = [24, 44, 76];

const step = (value: number) => ({ "--step": value }) as CSSProperties;

/** Rikaya's tubes changing shade behind a window with its colours and logo, on an endless loop. */
export function BrandKitWindow() {
  return (
    <div className="image-wrapper">
      <div className={styles.tubes}>
        {TUBES.map(({ shade, file }, turn) => (
          <img
            key={file}
            loading="lazy"
            fetchPriority={turn === 0 ? "auto" : "low"}
            src={`/img/packaging/rikaya-tube-${file}.webp`}
            alt={`Rikaya hair colour tube — ${shade}`}
            title={`Rikaya ${shade} Tube`}
            className="base-image"
            style={step(turn)}
          />
        ))}
      </div>
      <div className={`code-window ${styles.window}`}>
        <div className="window-header">
          <div className="dot red"></div>
          <div className="dot yellow"></div>
          <div className="dot green"></div>
          <span className="file-name">Rikaya brand kit</span>
        </div>
        <div className="code-content">
          <div className="brand-spec" style={{ color: "#fff" }}>
            <strong style={{ color: "#deb268" }}>Colours</strong>
            <div className="color-palette">
              {RIKAYA_COLORS.map(({ name, value }) => {
                const turn = TUBES.findIndex(({ shade }) => shade === name);
                return (
                  <div
                    key={name}
                    className={turn < 0 ? "swatch" : `swatch ${styles.shade}`}
                    title={name}
                    style={{ background: value, ...step(turn) }}
                  ></div>
                );
              })}
            </div>
            <strong style={{ color: "#deb268" }}>Logo at every size</strong>
            <div className="logo-scale">
              {LOGO_SIZES.map((size, index) => (
                <img
                  key={size}
                  className={styles.logo}
                  src="/img/social-work/rikaya-logo.webp"
                  alt={`Rikaya logo (${size}px)`}
                  title={`Rikaya logo (${size}px)`}
                  width={size}
                  height={size}
                  loading="lazy"
                  style={{ borderRadius: size / 6, ...step(index) }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
