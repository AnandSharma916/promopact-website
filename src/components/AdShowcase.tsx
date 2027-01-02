import type { CSSProperties } from "react";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./AdShowcase.module.css";

const LOGO = "/img/social-work/rikaya-logo.webp";

function Advertiser({ name }: { name: string }) {
  return (
    <div className={styles.advertiser}>
      <img src={LOGO} alt={`${name} logo`} title={name} width={36} height={36} loading="lazy" />
      <span>
        <strong>{name}</strong>
        <small>Sponsored</small>
      </span>
      <i className="fa-solid fa-ellipsis" aria-hidden="true"></i>
    </div>
  );
}

const PRODUCTS = [
  "natural-hair-colour-natural-black",
  "natural-hair-colour-dark-brown-kit",
  "natural-hair-colour-medium-brown-kit",
  "premium-value-pack-natural-black",
];

/**
 * Covers the phone while a search is typed and the brand is tapped, then opens onto the ad behind
 * it, in a loop. Decorative: with reduced motion only the ad is shown.
 */
function SearchScreen({ query, name, turn, dark }: { query: string; name: string; turn: number; dark?: boolean }) {
  return (
    <div
      className={dark ? `${styles.search} ${styles.dark}` : styles.search}
      style={{ "--letters": query.length, "--turn": turn } as CSSProperties}
      aria-hidden="true"
    >
      <div className={styles.field}>
        <i className="fa-solid fa-magnifying-glass"></i>
        <span className={styles.query}>
          <span className={styles.typed}>{query}</span>
          <span className={styles.caret}></span>
        </span>
      </div>
      <div className={styles.found}>
        <div className={styles.account}>
          <img src={LOGO} alt={`${name} logo`} title={name} width={40} height={40} loading="lazy" />
          <span>
            <strong>{name}</strong>
            <small>Natural Hair Colour</small>
          </span>
          <span className={styles.tap}></span>
        </div>
        <div className={styles.products}>
          {PRODUCTS.map((product) => {
            const label = `Rikaya ${product.replace(/-/g, " ")}`;
            return (
              <img key={product} src={`/img/shopify/rikaya-${product}.webp`} alt={label} title={label} loading="lazy" />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Rikaya's creatives in three Meta ad placements, each opened from a search. */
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
            <SearchScreen query="natural hair colour" name="rikayacare" turn={0} />
            <div className={`${styles.bar} ${styles.instagram}`}>Instagram</div>
            <Advertiser name="rikayacare" />
            <img
              className={styles.creative}
              src="/img/ads/rikaya-sale.webp"
              alt="Rikaya winter sale ad with three hair colour packs"
              title="Rikaya Winter Sale Instagram Feed Ad"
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
            <SearchScreen query="black hair colour" name="rikayacare" turn={1} dark />
            <img className={styles.blur} src="/img/ads/rikaya-black.webp" alt="Rikaya Natural Black hair colour ad backdrop" title="Rikaya Natural Black Ad" loading="lazy" />
            <div className={styles.progress}></div>
            <Advertiser name="rikayacare" />
            <img
              className={styles.creative}
              src="/img/ads/rikaya-black.webp"
              alt="Rikaya ad: the secret to beautiful black hair"
              title="Rikaya Instagram Stories Ad"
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
            <SearchScreen query="rikaya care" name="Rikaya Care" turn={2} />
            <div className={`${styles.bar} ${styles.facebook}`}>facebook</div>
            <Advertiser name="Rikaya Care" />
            <img
              className={styles.creative}
              src="/img/ads/rikaya-care.webp"
              alt="Rikaya ad: you deserve haircare that works for you"
              title="Rikaya Facebook Feed Ad"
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
