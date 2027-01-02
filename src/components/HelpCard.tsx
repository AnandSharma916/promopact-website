import { StartProject } from "@/components/StartProject";
import styles from "./HelpCard.module.css";

/** Animated contact card that fills the space beside FAQs and policies. */
export function HelpCard({ title, text }: { title: string; text: string }) {
  return (
    <div className={`${styles.card} help-card`}>
      <div className={styles.art} aria-hidden="true">
        <span className={styles.ring}></span>
        <span className={styles.main}><i className="fa-solid fa-comments"></i></span>
        <span className={styles.chip}><i className="fa-brands fa-whatsapp"></i></span>
        <span className={styles.chip}><i className="fa-solid fa-phone"></i></span>
        <span className={styles.chip}><i className="fa-solid fa-envelope"></i></span>
      </div>
      <div>
        <strong className={styles.title}>{title}</strong>
        <p className={styles.text}>{text}</p>
        <div className={styles.actions}>
          <a href="https://wa.me/919211990110" target="_blank" rel="noopener">
            <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp
          </a>
          <StartProject>Contact us</StartProject>
        </div>
      </div>
    </div>
  );
}
