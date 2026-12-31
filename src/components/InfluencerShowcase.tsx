import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./InfluencerShowcase.module.css";

/** Creator reels made with Rikaya. `id` is the last part of the reel's Instagram address. `likes` were read on 31 December 2026. */
export const REELS = [
  {
    id: "DekJITIhVkt",
    handle: "amay_tyagi2024",
    likes: 958,
    title: "From one order to a family favourite",
    text: "Ordered for one person, then borrowed by mum: how one hair colour ended up shared at home.",
  },
  {
    id: "DebBuzRxi-O",
    handle: "skindoc_jyotsna",
    likes: 38,
    title: "A doctor on choosing hair colour",
    text: "Why the ingredients matter as much as the shade, especially for a sensitive scalp.",
  },
];

/** Influencer work for Rikaya, played through Instagram's own embeds. */
export function InfluencerShowcase() {
  return (
    <section className={styles.section} id="influencer-work">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <span className={styles.label}>Client: Rikaya Care</span>
          <SectionTitle>
            Creators <Accent>Talking Rikaya</Accent>
          </SectionTitle>
          <p>
            For Rikaya&apos;s natural hair colour, creators tell the story in their own words. Each
            reel is a joint post, so it reaches the creator&apos;s followers and sits on the
            brand&apos;s page too.
          </p>
          <ul>
            {REELS.map((reel) => (
              <li key={reel.id}>
                <strong>{reel.title}</strong>
                <span>{reel.text}</span>
                <a
                  href={`https://www.instagram.com/${reel.handle}/`}
                  target="_blank"
                  rel="noopener"
                >
                  @{reel.handle}
                </a>
              </li>
            ))}
          </ul>
          <a
            className={styles.button}
            href="https://www.instagram.com/rikayacare/"
            target="_blank"
            rel="noopener"
          >
            <i className="fa-brands fa-instagram" aria-hidden="true"></i> See @rikayacare
          </a>
        </div>
        <div className={styles.reels}>
          {REELS.map((reel) => (
            <div key={reel.id} className={styles.reel}>
              {/* Sits behind the embed, for when Instagram is slow or blocked. */}
              <a
                href={`https://www.instagram.com/reel/${reel.id}/`}
                target="_blank"
                rel="noopener"
              >
                <i className="fa-brands fa-instagram" aria-hidden="true"></i> Watch on Instagram
              </a>
              <iframe
                src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                title={`Instagram reel by @${reel.handle} with Rikaya Care`}
                loading="lazy"
                allow="autoplay; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
