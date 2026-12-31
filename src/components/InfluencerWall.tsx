import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./InfluencerWall.module.css";

/** Rikaya pictures, one array per moving column. */
const COLUMNS = [
  ["packaging/rikaya-tube-dark-brown", "social-work/rikaya-2", "packaging/rikaya-box-medium-brown", "social-work/rikaya-1"],
  ["social-work/rikaya-6", "packaging/rikaya-tube-natural-black", "social-work/rikaya-5", "packaging/rikaya-box-natural-black"],
  ["social-work/rikaya-3", "packaging/rikaya-tube-medium-brown", "social-work/rikaya-4", "packaging/rikaya-box-dark-brown"],
];

const STEPS = [
  { icon: "fa-solid fa-user-check", title: "The right creator", text: "Chosen to fit your brand and audience." },
  { icon: "fa-solid fa-video", title: "Their own words", text: "A reel that sounds like them, not an advert." },
  { icon: "fa-solid fa-share-nodes", title: "One joint post", text: "Seen by their followers and on your page." },
];

/** Dark band: how a creator campaign works, beside a tilted wall of moving pictures. */
export function InfluencerWall() {
  return (
    <section className={`${styles.band} reveal`}>
      <div className={styles.copy}>
        <SectionTitle size="large" dark>
          One product, told in <Accent>many voices</Accent>
        </SectionTitle>
        <ol>
          {STEPS.map(({ icon, title, text }) => (
            <li key={title}>
              <i className={icon} aria-hidden="true"></i>
              <span>
                <strong>{title}</strong>
                {text}
              </span>
            </li>
          ))}
        </ol>
        <a href="#influencer-work">
          Watch the reels <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
        </a>
      </div>
      <div className={styles.view} aria-hidden="true">
        <div className={styles.wall}>
          {COLUMNS.map((files) => (
            <div key={files[0]} className={styles.column}>
              {/* Rendered twice for a seamless loop. */}
              {[...files, ...files].map((file, i) => (
                <img key={i} src={`/img/${file}.webp`} alt="" loading="lazy" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
