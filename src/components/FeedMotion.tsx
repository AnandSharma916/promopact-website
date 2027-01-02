import type { SocialWork } from "@/lib/socialWork";
import styles from "./FeedMotion.module.css";

const DIR = "/img/social-work";

type Props = { work: SocialWork; profile: NonNullable<SocialWork["profile"]> };

/** A client's Instagram page on a phone, in front of a wall of their posts. Everything keeps moving. */
export function FeedMotion({ work, profile }: Props) {
  const logo = `${DIR}/${work.file}-logo.webp`;
  const files = work.posts.map((_, i) => `${DIR}/${work.file}-${i + 1}.webp`);
  // Each column starts on a different post. The posts are repeated, so the loops have no visible seam.
  const column = (start: number) => {
    const posts = [...files.slice(start), ...files.slice(0, start)];
    return [...posts, ...posts];
  };
  const images = (list: string[]) =>
    list.map((src, i) => (
      <img
        key={i}
        src={src}
        alt={`${work.name} social media post`}
        title={`${work.name} social media post`}
        loading="lazy"
      />
    ));

  return (
    <div className={styles.frame} role="img" aria-label={`${work.name} Instagram page and posts`}>
      <div className={styles.wall}>
        {[3, 1, 4].map((start) => (
          <div key={start} className={styles.column}>
            {images(column(start))}
          </div>
        ))}
      </div>

      <div className={styles.brand}>
        <img src={logo} alt={`${work.name} logo`} title={work.name} />
        <strong>{work.name}</strong>
        <span className={styles.handle}>@{work.handle}</span>
        <span className={styles.industry}>{work.industry}</span>
      </div>

      <div className={styles.phone}>
        <div className={styles.profile}>
          <div className={styles.account}>
            <img src={logo} alt={`${work.name} logo`} title={work.name} />
            <div>
              <strong>{work.handle}</strong>
              <span>{work.name}</span>
            </div>
          </div>
          <span>{profile.bio}</span>
          <strong>{profile.site}</strong>
          <div className={styles.buttons}>
            <span>Follow</span>
            <span>Message</span>
          </div>
        </div>
        <div className={styles.feed}>
          <div className={styles.grid}>{images([...files, ...files, ...files])}</div>
        </div>
      </div>
    </div>
  );
}
