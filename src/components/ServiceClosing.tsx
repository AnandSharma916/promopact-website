import { StartProject } from "@/components/StartProject";
import { PageStyle } from "@/components/PageStyle";

/**
 * Ends every service page with a call to action. It also loads the shared
 * polish for these pages, which must come after their own stylesheets.
 */
export function ServiceClosing() {
  return (
    <>
      <PageStyle name="service-refresh" />
      <section className="service-cta fade-in">
        <h2>Let’s build something people remember</h2>
        <p>Tell us about your goals and our team will suggest the right plan for you.</p>
        <div className="service-cta-actions">
          <StartProject>Get a Free Consultation</StartProject>
          <a href="https://wa.me/919211990110" target="_blank" rel="noopener">
            <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
