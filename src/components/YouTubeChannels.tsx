import { Accent, SectionTitle } from "./SectionTitle";
import styles from "./YouTubeChannels.module.css";

/** Screenshots of the live channels are in public/img/youtube. */
const CHANNELS = [
  { file: "sb-machinery-channel", name: "SB Machinery", handle: "sbmachineryofficial", industry: "Footwear and EVA sheet machinery" },
  { file: "jb-microscope-channel", name: "JB Microscope", handle: "JBMicroscope", industry: "Digital and PCB inspection microscopes" },
];

/** Clients' live YouTube channels; each card opens the channel. */
export function YouTubeChannels() {
  return (
    <section className={styles.section} id="client-channels">
      <SectionTitle size="large">
        Client <Accent>YouTube Channels</Accent>
      </SectionTitle>
      <p className={styles.lead}>Live channels, with real videos, thumbnails and Shorts.</p>
      <div className={styles.grid}>
        {CHANNELS.map(({ file, name, handle, industry }) => (
          <a
            key={file}
            className={styles.card}
            href={`https://www.youtube.com/@${handle}`}
            target="_blank"
            rel="noopener"
          >
            <span className={styles.shot}>
              <img src={`/img/youtube/${file}.webp`} alt={`${name} YouTube channel page`} title={`${name} YouTube Channel`} loading="lazy" />
            </span>
            <h3>{name}</h3>
            <p>{industry}</p>
            <span className={styles.visit}>
              <i className="fab fa-youtube" aria-hidden="true"></i> @{handle}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
