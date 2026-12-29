import type { Metadata } from "next";
import Link from "next/link";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { Mockup } from "@/components/software/Mockup";
import { SOFTWARE } from "@/lib/software";
import { SoftwareCards } from "@/components/software/SoftwareCards";
import styles from "./software.module.css";

export const metadata: Metadata = {
  title: "Business Software: CRM, ERP, AI Chatbot & More | Promopact Marketing",
  description:
    "CRM, ERP, AI chatbot, WhatsApp automation, HRMS and mobile apps designed around the way your business works.",
};

export default function SoftwarePage() {
  return (
    <main className={styles.page}>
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
              <Link href="/contact-us" className={styles.primary}>
                Get a Free Demo
              </Link>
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
      <section className={styles.section} id="solutions">
        <div className={styles.heading} data-reveal>
          <span className={styles.eyebrow}>Our Solutions</span>
          <SectionTitle>
            Choose What You Want to <Accent>Simplify</Accent>
          </SectionTitle>
        </div>
        <SoftwareCards items={SOFTWARE} />
      </section>
      <RevealOnScroll selector="[data-reveal]" activeClasses={["is-in"]} once />
    </main>
  );
}
