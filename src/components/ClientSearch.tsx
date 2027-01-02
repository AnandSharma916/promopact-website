import { PAGE_ONE_SEARCHES, TRAFFIC } from "@/lib/seo";
import styles from "./ClientSearch.module.css";

const { search, client } = PAGE_ONE_SEARCHES[0];
const report = TRAFFIC.find(({ name }) => name === client)!;

/** A grey stand-in for another website's search result. */
function OtherResult() {
  return (
    <div className={styles.other}>
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}

/**
 * A phone on which a client's keyword is typed into Google and their website comes up.
 * `card` is the small version for the homepage service card, without the note.
 */
export function ClientSearch({ card }: { card?: boolean }) {
  return (
    <figure className={card ? `${styles.figure} ${styles.card}` : styles.figure}>
      <div
        className={styles.stage}
        role="img"
        aria-label={`A Google search for “${search}” finds ${client} on page 1. ${report.organic} visits from organic search.`}
      >
        <div className={styles.phone}>
          <div className={styles.google}>
            <span>G</span>
            <span>o</span>
            <span>o</span>
            <span>g</span>
            <span>l</span>
            <span>e</span>
          </div>
          <div className={styles.bar}>
            {/* The hidden copy gives the typed text its full width. */}
            <span className={styles.query}>
              <span className={styles.ghost}>{search}</span>
              <span className={styles.typed}>{search}</span>
            </span>
            <i className={`fa-solid fa-magnifying-glass ${styles.icon}`}></i>
          </div>
          <div className={styles.results}>
            <OtherResult />
            <div className={styles.gap}></div>
            <OtherResult />
            <OtherResult />
          </div>
        </div>

        <div className={styles.found}>
          <div className={styles.foundText}>
            <img loading="lazy" src="/img/clients/mediplus.webp" alt={`${client} logo`} title={client} className={styles.logo} />
            <span className={styles.url}>mediplusindialtd.com</span>
            <span className={styles.name}>{client}</span>
            <span className={styles.desc}>
              I.V. cannulas, blood collection and healthcare products.
            </span>
          </div>
          <img loading="lazy" src="/img/hero/post-mediplus-1.webp" alt={`${client} featured post`} title={`${client} SEO result`} className={styles.photo} />
        </div>

        <div className={styles.stats}>
          <div>
            <strong>Page 1</strong>
            <span>on Google</span>
          </div>
          <div>
            <strong>{report.organic}</strong>
            <span>visits from organic search</span>
          </div>
        </div>
      </div>
      {!card && (
        <figcaption className={styles.note}>
          Illustration of a real result. Keyword tracking, December 2026. Google Analytics,{" "}
          {report.period}.
        </figcaption>
      )}
    </figure>
  );
}
