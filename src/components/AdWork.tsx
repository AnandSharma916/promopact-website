import type { CSSProperties } from "react";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { ADS, CAMPAIGNS, SALES, type Ad } from "@/lib/adWork";
import styles from "./AdWork.module.css";

const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;

function AdPhone({ ad, copy }: { ad: Ad; copy: boolean }) {
  const picture = (
    <img
      className={styles.picture}
      src={`/img/ads/${ad.image}.webp`}
      alt={copy ? "" : ad.alt}
      loading="lazy"
    />
  );
  if (ad.format === "story") {
    return <div className={`${styles.phone} ${styles.story}`}>{picture}</div>;
  }
  const facebook = ad.format === "facebook";
  return (
    <div className={styles.phone}>
      <div className={styles.advertiser}>
        <span className={styles.avatar}>{ad.client[0]}</span>
        <span>
          <strong>{ad.handle}</strong>
          <small>Ad</small>
        </span>
        <i className="fa-solid fa-ellipsis" aria-hidden="true"></i>
      </div>
      {facebook && <p className={styles.text}>{ad.text}</p>}
      {picture}
      <div className={facebook ? styles.link : `${styles.link} ${styles.message}`}>
        {ad.title && <strong>{ad.title}</strong>}
        <span>{ad.button}</span>
        {!facebook && <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>}
      </div>
      {facebook ? (
        <div className={styles.counts}>
          <span>
            <i className="fa-solid fa-thumbs-up" aria-hidden="true"></i> {ad.reactions}
          </span>
          <span>{ad.comments} comments</span>
        </div>
      ) : (
        <p className={styles.text}>
          <strong>{ad.handle}</strong> {ad.text}
        </p>
      )}
    </div>
  );
}

/** Live client ads sliding past, then what campaigns brought in. */
export function AdWork() {
  return (
    <section className={styles.section} id="ad-results">
      <div className={styles.heading}>
        <SectionTitle>
          Ads We <Accent>Run</Accent>
        </SectionTitle>
        <p>Facebook and Instagram ads for our clients, as people see them on their phones.</p>
      </div>

      <div className={styles.window}>
        <div className={styles.track}>
          {/* Shown twice, so the loop has no visible seam. */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} className={styles.ads} aria-hidden={copy || undefined}>
              {ADS.map((ad) => (
                <li key={ad.image}>
                  <AdPhone ad={ad} copy={copy} />
                  <strong className={styles.client}>{ad.client}</strong>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className={styles.heading}>
        <SectionTitle>
          The <Accent>Results</Accent>
        </SectionTitle>
      </div>
      <div className={`reveal ${styles.results}`}>
        <div className={styles.sales}>
          <p className={styles.figure}>{rupees(SALES.total)}</p>
          <p className={styles.label}>in purchases from {SALES.client} ads</p>
          <ul>
            {SALES.creatives.map(({ name, value }, i) => (
              <li key={name}>
                <span>{name}</span>
                <strong>{rupees(value)}</strong>
                <span
                  className={styles.bar}
                  aria-hidden="true"
                  style={{ "--share": value / SALES.total, "--i": i } as CSSProperties}
                ></span>
              </li>
            ))}
          </ul>
          <p className={styles.detail}>Four of the ads. The total covers every ad in the report.</p>
        </div>
        {CAMPAIGNS.map(({ figure, label, detail }) => (
          <div key={label} className={styles.campaign}>
            <p className={styles.figure}>{figure}</p>
            <p className={styles.label}>{label}</p>
            <p className={styles.detail}>{detail}</p>
          </div>
        ))}
      </div>
      <p className={styles.note}>
        From Meta Ads Manager reports. Results change with the product, budget and season.
      </p>
    </section>
  );
}
