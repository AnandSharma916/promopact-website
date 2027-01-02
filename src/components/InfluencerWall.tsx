import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./InfluencerWall.module.css";

/** Creators' reels and beauty products, one array per moving column. */
const COLUMNS = [
  ["influencers/reels/DU28hyKE8gO", "photoshoot/lip-butter", "photoshoot/sunscreen"],
  ["photoshoot/bottles-set", "influencers/reels/DT5MgKsk8XT", "influencers/reels/DgSNhtBzyBe"],
  ["influencers/reels/C_h39HQPt8b", "photoshoot/jars", "photoshoot/bottles"],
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
              {[...files, ...files].map((file, i) => {
                const label = `Influencer campaign - ${file.split("/").pop()!.replace(/-/g, " ")}`;
                return <img key={i} src={`/img/${file}.webp`} alt={label} title={label} loading="lazy" />;
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
