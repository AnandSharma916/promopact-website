import type { CSSProperties } from "react";
import type { ClientProject } from "@/lib/clients";
import { ScrollingShot } from "./ScrollingShot";
import styles from "./DeviceMockup.module.css";

/** How long each device takes to scroll through the website, so they never move in step. */
const SECONDS = { desktop: 26, tablet: 21, mobile: 24 };

type Props = {
  project: ClientProject;
  alt?: string;
  /** `fill` takes the height of its parent; `bare` has no backdrop. */
  variant?: "fill" | "bare";
  loading?: "lazy" | "eager";
};

/** A client's website scrolling on a laptop, tablet and phone, or their logo on all three. */
export function DeviceMockup({ project, alt: customAlt, variant, loading = "lazy" }: Props) {
  const screen = (device: "desktop" | "tablet" | "mobile") => {
    const isLogo = "logo" in project;
    // Only the laptop image is described; the other two repeat it.
    const alt =
      device !== "desktop"
        ? ""
        : (customAlt ??
          (isLogo
            ? `${project.name} logo`
            : `${project.name} website on a laptop, tablet and phone`));
    return (
      <div className={isLogo && project.dark ? `${styles.screen} ${styles.dark}` : styles.screen}>
        {isLogo ? (
          <img className={styles.logo} src={project.logo} alt={alt} loading={loading} />
        ) : (
          <ScrollingShot
            src={project.screens[device]!}
            alt={alt}
            seconds={SECONDS[device]}
            loading={loading}
          />
        )}
      </div>
    );
  };
  const hasTablet = "logo" in project || project.screens.tablet;

  return (
    <div
      className={variant ? `${styles.stage} ${styles[variant]}` : styles.stage}
      style={{ "--tint": project.tint } as CSSProperties}
    >
      <div className={styles.laptop}>
        {screen("desktop")}
        <div className={styles.base}></div>
      </div>
      {hasTablet && <div className={styles.tablet}>{screen("tablet")}</div>}
      <div className={styles.phone}>{screen("mobile")}</div>
    </div>
  );
}
