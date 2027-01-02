import { PunchLine } from "@/components/PunchLine";
import { StartProject } from "@/components/StartProject";
import { PageSchema } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/pages";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { Mockup } from "@/components/software/Mockup";
import { SOFTWARE } from "@/lib/software";
import { SoftwareCards } from "@/components/software/SoftwareCards";
import styles from "./software.module.css";

export const metadata = pageMetadata("/software");

export default function SoftwarePage() {
  return (
    <main className={styles.page}>
      <PageSchema path="/software" />
      <section className={styles.hero}>
        <div className={styles.glow}></div>
        <div className={styles.heroGrid}>
          <div data-reveal="left">
            <span className={styles.eyebrow}>Promopact Software</span>
            <h1>
              Smart Software for <span>Growing Businesses</span>
            </h1>
            <p>
              We already help brands get found. Now let us help you manage every lead, order,
              employee and conversation that follows.
            </p>
            <div className={styles.actions}>
              <StartProject className={styles.primary}>
                Get a Free Demo
              </StartProject>
              <a href="#solutions" className={styles.secondary}>
                Explore Solutions
              </a>
            </div>
          </div>
          <div className={styles.stage} data-reveal="right">
            <Mockup slug="erp" />
          </div>
        </div>
      </section>
      <PunchLine page="software" />
      <section className={styles.section} id="solutions">
        <div className={styles.heading} data-reveal>
          <span className={styles.eyebrow}>Our Solutions</span>
          <SectionTitle>
            Choose What You Want to <Accent>Simplify</Accent>
          </SectionTitle>
        </div>
        <SoftwareCards items={SOFTWARE} />
      </section>
      <RevealOnScroll selector="[data-reveal]" activeClasses={["is-in"]} />
    </main>
  );
}
