import type { CSSProperties } from "react";
import styles from "./YouTubeReel.module.css";

/** What each service in "Our Service Ecosystem" does for a brand, in the same order. */
const CHAPTERS = [
  { word: "Searchable", service: "Channel Optimization" },
  { word: "Found", service: "Video SEO & Discovery" },
  { word: "Watched", service: "Strategy & Scripting" },
  { word: "Followed", service: "Audience Involvement" },
  { word: "Chosen", service: "Ads & Marketing" },
];

/** Cut from the clients' channel screenshots, in public/img/youtube/thumbs. */
const VIDEOS = ["sb-video-1", "sb-video-2", "sb-video-3", "sb-video-4"];
const SHORTS = ["jb-short-1", "sb-short-2", "jb-short-2", "sb-short-3", "jb-short-3", "sb-short-1", "jb-short-4"];

/** The line is repeated above and below, and each copy is cut off a little more. */
const ROWS = [-3, -2, -1, 0, 1, 2, 3];

const turn = (i: number) => ({ "--i": i }) as CSSProperties;

function Strip({ files, className }: { files: string[]; className: string }) {
  // Two equal halves make the loop seamless; each half is wider than any screen.
  const half = [...files, ...files, ...files];
  return (
    <div className={`${styles.strip} ${className}`}>
      {[...half, ...half].map((file, i) => {
        const label = `YouTube client thumbnail - ${file.replace(/-/g, " ")}`;
        return <img key={i} className={styles.thumb} src={`/img/youtube/thumbs/${file}.webp`} alt={label} title={label} loading="lazy" />;
      })}
    </div>
  );
}

/** A player showing what YouTube management does, between real thumbnails from clients' channels. */
export function YouTubeReel() {
  return (
    <section
      className={`full-img-section reveal ${styles.stage}`}
      role="img"
      aria-label={`${CHAPTERS.map(({ word, service }) => `Be ${word.toLowerCase()}: ${service}`).join(". ")}. Around it are videos and Shorts from our clients SB Machinery and JB Microscope.`}
    >
      <Strip files={VIDEOS} className={styles.videos} />
      <div className={styles.lines}>
        {ROWS.map((row) => (
          <div
            key={row}
            className={styles.line}
            data-side={Math.sign(row)}
            style={{ "--far": Math.abs(row) } as CSSProperties}
          >
            {CHAPTERS.map(({ word }, i) => (
              <span key={word} style={turn(i)}>
                Be {word}
              </span>
            ))}
          </div>
        ))}
      </div>
      <Strip files={SHORTS} className={styles.shorts} />
      <div className={styles.player}>
        <div className={styles.bar}>
          <div className={styles.played}></div>
        </div>
        <div className={styles.controls}>
          <i className="fa-solid fa-play"></i>
          <div className={styles.chapter}>
            {CHAPTERS.map(({ service }, i) => (
              <span key={service} style={turn(i)}>
                {service}
              </span>
            ))}
          </div>
          <span className={styles.credit}>Client videos: SB Machinery, JB Microscope</span>
        </div>
      </div>
    </section>
  );
}
