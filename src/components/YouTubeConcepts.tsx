import { DeviceMockup } from "./DeviceMockup";
import { Accent, SectionTitle } from "./SectionTitle";
import styles from "./YouTubeConcepts.module.css";

/** Images are in public/img/youtube, made from the clients' social media creatives. */
const CONCEPTS = [
  { file: "x-guard", name: "X-Guard PPF", industry: "Paint protection film", tint: "#e11d48" },
  { file: "mediplus", name: "Mediplus India", industry: "Medical devices", tint: "#1d4ed8" },
  { file: "light-hut", name: "Light-Hut", industry: "Decorative lighting", tint: "#b7793f" },
  { file: "apl", name: "APL Print Pack", industry: "Adhesive tapes", tint: "#eab308" },
];

/** Channel page, video page and Shorts designs for four client brands. */
export function YouTubeConcepts() {
  return (
    <section className={styles.section} id="channel-concepts">
      <SectionTitle size="large">
        Channel <Accent>Design Concepts</Accent>
      </SectionTitle>
      <p className={styles.lead}>
        One look for the channel page, thumbnails and Shorts. We made these concepts from creatives
        we designed for our clients.
      </p>
      <div className={styles.grid}>
        {CONCEPTS.map(({ file, name, industry, tint }) => (
          <article key={file}>
            <DeviceMockup
              alt={`YouTube channel design concept for ${name}`}
              project={{
                category: "industrial",
                industry,
                name,
                desc: "",
                tint,
                screens: {
                  desktop: `/img/youtube/${file}.webp`,
                  tablet: `/img/youtube/${file}-tablet.webp`,
                  mobile: `/img/youtube/${file}-mobile.webp`,
                },
              }}
            />
            <h3>{name}</h3>
            <p>{industry}, design concept</p>
          </article>
        ))}
      </div>
    </section>
  );
}
