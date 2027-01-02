import type { CSSProperties } from "react";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { FeedMotion } from "@/components/FeedMotion";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { SOCIAL_WORK, type SocialWork } from "@/lib/socialWork";
import styles from "./SocialShowcase.module.css";

const DIR = "/img/social-work";

function Posts({ work, copy = false }: { work: SocialWork; copy?: boolean }) {
  return (
    <ul className={styles.posts} aria-hidden={copy || undefined}>
      {work.posts.map((post, i) => (
        <li key={post}>
          <img
            src={`${DIR}/${work.file}-${i + 1}.webp`}
            alt={`${work.name} post: ${post}`}
            title={`${work.name} post: ${post}`}
            width={480}
            height={576}
            loading="lazy"
          />
        </li>
      ))}
    </ul>
  );
}

/** Client Instagram work: a looping video and the posts themselves. */
export function SocialShowcase() {
  return (
    <section className={styles.section} id="social-work">
      <div className={styles.heading}>
        <SectionTitle dark>
          Feeds We <Accent>Design &amp; Run</Accent>
        </SectionTitle>
        <p>Real posts from our clients&apos; Instagram pages.</p>
      </div>
      {SOCIAL_WORK.map((work) => (
        <article
          key={work.file}
          className={styles.client}
          style={{ "--brand": work.color } as CSSProperties}
        >
          <div className={styles.video}>
            {work.profile ? (
              <FeedMotion work={work} profile={work.profile} />
            ) : (
              <BackgroundVideo
                src={`${DIR}/${work.file}.mp4`}
                poster={`${DIR}/${work.file}-poster.webp`}
              />
            )}
          </div>
          <div className={styles.info}>
            <span className={styles.industry}>{work.industry}</span>
            <h3>{work.name}</h3>
            <p>{work.about}</p>
            <a href={`https://www.instagram.com/${work.handle}/`} target="_blank" rel="noopener">
              <i className="fa-brands fa-instagram" aria-hidden="true"></i> @{work.handle}
            </a>
          </div>
          <div className={styles.moving}>
            {/* Shown twice, so the loop has no visible seam. */}
            <div className={styles.track}>
              <Posts work={work} />
              <Posts work={work} copy />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
