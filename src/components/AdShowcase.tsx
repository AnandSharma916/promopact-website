import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./AdShowcase.module.css";

const LOGO = "/img/social-work/rikaya-logo.webp";

function Advertiser({ name }: { name: string }) {
  return (
    <div className={styles.advertiser}>
      <img src={LOGO} alt="" width={36} height={36} loading="lazy" />
      <span>
        <strong>{name}</strong>
        <small>Sponsored</small>
      </span>
      <i className="fa-solid fa-ellipsis" aria-hidden="true"></i>
    </div>
  );
}

/** Rikaya's creatives previewed in three Meta ad placements. */
export function AdShowcase() {
  return (
    <section className={styles.section} id="ad-work">
      <div className={styles.heading}>
        <span className={styles.label}>Client: Rikaya Care</span>
        <SectionTitle dark>
          One Brand, <Accent>Every Placement</Accent>
        </SectionTitle>
        <p>
          We manage ads for Rikaya&apos;s natural hair colour. These previews show its creatives in
          the places people scroll most.
        </p>
      </div>

      <div className={styles.placements}>
        <figure>
          <div className={styles.phone}>
            <div className={`${styles.bar} ${styles.instagram}`}>Instagram</div>
            <Advertiser name="rikayacare" />
            <img
              className={styles.creative}
              src="/img/ads/rikaya-sale.webp"
              alt="Rikaya winter sale ad with three hair colour packs"
              loading="lazy"
            />
            <div className={styles.shop}>
              Shop now <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </div>
            <div className={styles.actions} aria-hidden="true">
              <i className="fa-regular fa-heart"></i>
              <i className="fa-regular fa-comment"></i>
              <i className="fa-regular fa-paper-plane"></i>
              <i className="fa-regular fa-bookmark"></i>
            </div>
          </div>
          <figcaption>
            <strong>Instagram feed</strong>
            Offer ad for the winter sale
          </figcaption>
        </figure>

        <figure>
          <div className={`${styles.phone} ${styles.story}`}>
            <img className={styles.blur} src="/img/ads/rikaya-black.webp" alt="" loading="lazy" />
            <div className={styles.progress}></div>
            <Advertiser name="rikayacare" />
            <img
              className={styles.creative}
              src="/img/ads/rikaya-black.webp"
              alt="Rikaya ad: the secret to beautiful black hair"
              loading="lazy"
            />
            <span className={styles.storyButton}>Shop now</span>
          </div>
          <figcaption>
            <strong>Instagram Stories</strong>
            Full-screen ad for one shade
          </figcaption>
        </figure>

        <figure>
          <div className={styles.phone}>
            <div className={`${styles.bar} ${styles.facebook}`}>facebook</div>
            <Advertiser name="Rikaya Care" />
            <img
              className={styles.creative}
              src="/img/ads/rikaya-care.webp"
              alt="Rikaya ad: you deserve haircare that works for you"
              loading="lazy"
            />
            <div className={styles.link}>
              <span>
                <small>rikayacare.com</small>
                <strong>Natural Hair Colour</strong>
              </span>
              <span className={styles.linkButton}>Shop now</span>
            </div>
          </div>
          <figcaption>
            <strong>Facebook feed</strong>
            Product ad that links to the store
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
