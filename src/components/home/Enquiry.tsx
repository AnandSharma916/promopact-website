import { ContactForm } from "@/components/ContactForm";
import { PageStyle } from "@/components/PageStyle";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./Enquiry.module.css";

/** Ends the homepage with a way to get in touch. */
export function Enquiry() {
  return (
    <section className={styles.section} id="enquiry">
      <PageStyle name="contact-form" />
      <div className={styles.grid}>
        <div>
          <SectionTitle size="large" dark>
            Your next customer is <Accent>already searching</Accent>
          </SectionTitle>
          <p className={styles.lead}>
            Tell us about your business. Our team will contact you and suggest the right plan.
          </p>
          <div className={styles.actions}>
            <a className={styles.whatsapp} href="https://wa.me/919211990110" target="_blank" rel="noopener">
              <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
            </a>
            <a className={styles.call} href="tel:+919211990110">
              <i className="fa-solid fa-phone" aria-hidden="true"></i> +91-9211990110
            </a>
          </div>
        </div>
        <div className={`ct-form-card ${styles.card}`}>
          <ContactForm compact />
        </div>
      </div>
    </section>
  );
}
