import { BackgroundVideo } from "@/components/BackgroundVideo";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./ReelPhones.module.css";

/**
 * Creator reels. `id` is the last part of the reel's Instagram address and the name of its files
 * in public/img/influencers/reels. A reel without `video` shows its cover picture.
 */
const REELS = [
  { id: "DgSNhtBzyBe", handle: "seemamehtasm", topic: "Hair colour with mum", video: true },
  { id: "DU28hyKE8gO", handle: "yc.india.official", topic: "Everyday sun protection", video: true },
  { id: "C_h39HQPt8b", handle: "sonali_5_singh", topic: "Morning skincare routine", video: false },
  { id: "DT5MgKsk8XT", handle: "yc.india.official", topic: "Vitamin C serum lotion", video: true },
];

/** Two identical halves make the loop seamless; each half is wider than the screen. */
const COPIES = [0, 1, 2, 3];

/** A row of iPhones that never stops moving, each playing a creator's reel. */
export function ReelPhones() {
  return (
    <section className={styles.section} aria-label="Creator reels">
      <div className={styles.heading}>
        <SectionTitle size="large">
          Reels People <Accent>Stop For</Accent>
        </SectionTitle>
        <p>Tap a phone to watch the full reel on Instagram.</p>
      </div>
      <div className={styles.view}>
        <div className={styles.track}>
          {COPIES.flatMap((copy) =>
            REELS.map(({ id, handle, topic, video }) => {
              const file = `/img/influencers/reels/${id}`;
              return (
                <a
                  key={`${copy}-${id}`}
                  className={styles.phone}
                  href={`https://www.instagram.com/reel/${id}/`}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${topic}: reel by @${handle} on Instagram`}
                  aria-hidden={copy > 0 || undefined}
                  tabIndex={copy > 0 ? -1 : undefined}
                >
                  <span className={styles.screen}>
                    {video ? (
                      <BackgroundVideo src={`${file}.mp4`} poster={`${file}.webp`} />
                    ) : (
                      <img className={styles.cover} src={`${file}.webp`} alt={`Instagram reel by @${handle}: ${topic}`} title={`@${handle} — ${topic}`} loading="lazy" />
                    )}
                    <span className={styles.actions} aria-hidden="true">
                      <i className="fa-solid fa-heart"></i>
                      <i className="fa-regular fa-comment"></i>
                      <i className="fa-regular fa-paper-plane"></i>
                    </span>
                    <span className={styles.caption}>
                      <strong>@{handle}</strong>
                      <span>{topic}</span>
                    </span>
                  </span>
                </a>
              );
            }),
          )}
        </div>
      </div>
    </section>
  );
}
