"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { PAGE_ONE_SEARCHES, RANKINGS } from "@/lib/seo";
import styles from "./RankingGrowth.module.css";

const TURN_MS = 6000;

/** Clients that are in both the keyword tracking and the example searches. */
const CLIENTS = [
  { name: "Atal Hose", logo: "atal-hose" },
  { name: "SB Machinery", logo: "sb-machinery" },
  { name: "Fan Air India", logo: "fan-air" },
].map((client) => ({
  ...client,
  search: PAGE_ONE_SEARCHES.find((s) => s.client === client.name)!.search,
  ...RANKINGS.find((r) => r.name === client.name)!,
}));

const ICONS = [
  "fa-brands fa-google",
  "fa-solid fa-location-dot",
  "fa-solid fa-wand-magic-sparkles",
  "fa-solid fa-magnifying-glass-chart",
];

/** A tilted results page: a search is typed, the client comes forward, and their page 1 keywords grow. */
export function RankingGrowth() {
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setTurn((t) => t + 1);
    }, TURN_MS);
    return () => clearInterval(timer);
  }, []);

  const { name, logo, search, before, after, tracked } = CLIENTS[turn % CLIENTS.length];
  const numbers = {
    "--before": before,
    "--after": after,
    "--low": before / tracked,
    "--high": after / tracked,
    "--letters": search.length,
  } as CSSProperties;

  return (
    <div
      className={styles.stage}
      role="img"
      aria-label={`Keywords on page 1 of Google, first check to December 2026: ${CLIENTS.map(
        (c) => `${c.name}, ${c.before} to ${c.after} of ${c.tracked}`,
      ).join("; ")}.`}
    >
      <div className={styles.scene}>
        <div className={styles.panel}></div>
        {/* A new key restarts every animation for the next client. */}
        <div key={turn} className={styles.turn} style={numbers}>
          <div className={styles.search}>
            <i className="fa-brands fa-google"></i>
            <span className={styles.query}>{search}</span>
          </div>

          <div className={styles.result}>
            <img src={`/img/clients/${logo}.webp`} alt={`${name} logo`} title={name} />
            <span className={styles.client}>
              <strong>{name}</strong>
              <span>Found on Google</span>
            </span>
          </div>
          <div className={styles.page}>Page 1</div>

          <div className={styles.total}>
            <strong className={styles.count}></strong>
            <span>of {tracked} keywords on page 1 of Google</span>
          </div>
          <div className={styles.chart}>
            <div className={styles.first}>
              <b>{before}</b>
            </div>
            <div className={styles.latest}>
              <b>{after}</b>
            </div>
          </div>
          <div className={styles.dates}>
            <span>Aug–Sep 2026</span>
            <span>Dec 2026</span>
          </div>
        </div>
        {ICONS.map((icon) => (
          <span key={icon} className={styles.icon}>
            <i className={icon}></i>
          </span>
        ))}
      </div>
    </div>
  );
}
