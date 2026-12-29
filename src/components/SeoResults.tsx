import type { CSSProperties } from "react";
import { PAGE_ONE_SEARCHES, RANKINGS, TRAFFIC } from "@/lib/seo";
import { DeviceMockup } from "./DeviceMockup";
import { Accent, SectionTitle } from "./SectionTitle";
import styles from "./SeoResults.module.css";

/** Traffic reports, page 1 growth and example searches of SEO clients. */
export function SeoResults() {
  return (
    <section className={styles.section} id="seo-results">
      <SectionTitle size="large">
        SEO <Accent>Results</Accent>
      </SectionTitle>
      <p className={styles.lead}>
        Our SEO team has put more than 9,000 keywords on page 1 of Google, across 47 client
        websites.
      </p>

      <div className={styles.reports}>
        {TRAFFIC.map((report) => (
          <article key={report.file}>
            <DeviceMockup
              alt={`Google Analytics report for ${report.name}`}
              project={{
                category: "industrial",
                industry: report.industry,
                name: report.name,
                desc: "",
                tint: report.tint,
                screens: {
                  desktop: `/img/seo/${report.file}.webp`,
                  mobile: `/img/seo/${report.file}-mobile.webp`,
                },
              }}
            />
            <h3>{report.name}</h3>
            <dl className={styles.stats}>
              <div>
                <dt>Visits from organic search</dt>
                <dd>{report.organic}</dd>
              </div>
              <div>
                <dt>Active users</dt>
                <dd>{report.users}</dd>
              </div>
            </dl>
            <p className={styles.note}>Google Analytics, {report.period}</p>
          </article>
        ))}
      </div>

      <div className={styles.growth}>
        <div>
          <h3>Keywords on page 1 of Google</h3>
          <p className={styles.key}>
            <span className={styles.keyBefore}>August or September 2026</span>
            <span className={styles.keyAfter}>December 2026</span>
          </p>
          <ul className={styles.bars}>
            {RANKINGS.map(({ name, tracked, before, after }) => (
              <li key={name}>
                <span className={styles.client}>{name}</span>
                <span className={styles.change}>
                  {before} to <strong>{after}</strong> of {tracked}
                </span>
                <span
                  className={styles.bar}
                  aria-hidden="true"
                  style={
                    {
                      "--before": `${(before / tracked) * 100}%`,
                      "--after": `${(after / tracked) * 100}%`,
                    } as CSSProperties
                  }
                ></span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Searches that find our clients on page 1</h3>
          <ul className={styles.searches}>
            {PAGE_ONE_SEARCHES.map(({ search, client }) => (
              <li key={search}>
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                <span>
                  {search}
                  <small>{client}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className={styles.note}>
        From our keyword tracking, December 2026. Google results change over time and by location.
      </p>
    </section>
  );
}
