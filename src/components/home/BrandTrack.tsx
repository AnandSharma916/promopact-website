import type { ReactNode } from "react";
import { RANKINGS, TRAFFIC } from "@/lib/seo";
import styles from "./BrandTrack.module.css";

/** Posts designed for social media clients, from public/img/social-work. */
const POSTS = [1, 2, 3, 4].flatMap((n) =>
  ["light-hut", "mediplus", "x-guard"].map(
    (client) => `/img/social-work/${client}-${client === "light-hut" && n === 1 ? 5 : n}.webp`,
  ),
);

/** Client websites, from public/img/work. */
const WEBSITES = [
  "asva",
  "autologic",
  "light-hut",
  "jyoti-equipment",
  "green-vidyut",
  "janson-exports",
  "corel-cables",
  "santosh-nursery",
  "kinny",
  "kee-diagnostics",
  "eurocon",
  "fan-air",
  "quintessence-atelier",
  "raw",
  "sn-partners",
  "barcodes-world",
  "atal-hose",
  "turbotech",
  "open-minds",
];

const SEO_COLORS = ["#d81b60", "#6a1b9a", "#1565c0", "#00796b"];

const picture = (src: string, className: string, label: string) => (
  <img key={src} loading="lazy" src={src} alt={label} title={label} className={className} />
);

const labelFrom = (src: string, suffix: string) => {
  const name = src.split("/").pop()!.replace(/\.webp$/, "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return `${name} ${suffix}`;
};

const TRACKS: Record<"social" | "websites" | "seo", ReactNode[]> = {
  social: POSTS.map((src) => picture(src, styles.post, labelFrom(src, "social media post"))),
  websites: WEBSITES.map((file) => picture(`/img/work/${file}.webp`, styles.website, labelFrom(file, "website design"))),
  // Page 1 growth of SEO clients, with an analytics report after every fourth card and the last one.
  seo: RANKINGS.flatMap(({ name, before, after }, i) => {
    const card = (
      <div key={name} className={styles.seo} style={{ background: SEO_COLORS[i % SEO_COLORS.length] }}>
        <span>{name}</span>
        <b>
          {before} <i className="fa-solid fa-arrow-right"></i> {after}
        </b>
        <strong>keywords on page 1 of Google</strong>
      </div>
    );
    const report = (i % 4 === 3 || i === RANKINGS.length - 1) && TRAFFIC[Math.floor(i / 4)];
    return report
      ? [card, picture(`/img/seo/${report.file}.webp`, styles.website, `${report.name} Google Analytics SEO report`)]
      : [card];
  }),
};

/** One row of the branding marquee; the cards are rendered twice for a seamless loop. */
export function BrandTrack({ name, reverse }: { name: keyof typeof TRACKS; reverse?: boolean }) {
  return (
    <div className={reverse ? `${styles.track} ${styles.reverse}` : styles.track} aria-hidden="true">
      {[0, 1].map((copy) => (
        <div key={copy} className={styles.group}>
          {TRACKS[name]}
        </div>
      ))}
    </div>
  );
}
