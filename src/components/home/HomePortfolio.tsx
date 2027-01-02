import Link from "next/link";
import { DeviceMockup } from "@/components/DeviceMockup";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { clientSite, WEBSITE_CLIENTS } from "@/lib/clients";
import styles from "./HomePortfolio.module.css";

/** Client websites shown on the homepage, in this order. The rest are on /website-development. */
const FEATURED = [
  "ASVA India",
  "Eurocon Systems",
  "Quintessence Atelier",
  "Turbotech Chemical",
  "Barcodes World",
  "Kinny",
].map(clientSite);

export function HomePortfolio() {
  return (
    <section className={styles.section} aria-labelledby="websites-title">
      <div className={`${styles.heading} arch-gsap-reveal`}>
        <span className="arch-tagline">Our Portfolio</span>
        <SectionTitle id="websites-title">
          Websites We <Accent>Have Built</Accent>
        </SectionTitle>
      </div>
      <div className={styles.grid}>
        {FEATURED.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener"
            className={`${styles.card} arch-gsap-reveal`}
          >
            <DeviceMockup project={project} />
            <span>{project.industry}</span>
            <h3>{project.name}</h3>
            <p>{project.desc}</p>
          </a>
        ))}
      </div>
      <Link href="/website-development" className={styles.more}>
        See all {WEBSITE_CLIENTS.length} websites
      </Link>
    </section>
  );
}
