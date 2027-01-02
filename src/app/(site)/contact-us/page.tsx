import { ContactForm } from "@/components/ContactForm";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Accent, SectionTitle } from "@/components/SectionTitle";

const ADDRESS =
  "1003, 10th Floor, Pearls Business Park, Near Fun Cinema, Netaji Subhash Place, New Delhi – 110034";
const MAP_QUERY = "Pearl+Business+Park,+Netaji+Subhash+Place,+New+Delhi+110034";

const WHATSAPP = "https://wa.me/919211990110";

const CHANNELS = [
  {
    href: WHATSAPP,
    icon: "fa-brands fa-whatsapp",
    color: "#128c4b",
    title: "WhatsApp",
    value: "Chat with us",
  },
  {
    href: "tel:+919211990110",
    icon: "fa-solid fa-phone",
    color: "#e91e63",
    title: "Call us",
    value: "+91-9211990110",
  },
  {
    href: "mailto:info@promopact.in",
    icon: "fa-solid fa-envelope",
    color: "#8e24aa",
    title: "Email",
    value: "info@promopact.in",
  },
];

const STEPS = [
  { title: "You tell us what you need", text: "Fill in the form, or message us on WhatsApp." },
  { title: "We talk it through", text: "Our team contacts you to understand your goals." },
  { title: "You get a clear plan", text: "We suggest the right services for your brand." },
];

const SOCIALS = [
  {
    href: "https://www.instagram.com/promopactmarketing_/",
    icon: "fa-brands fa-instagram",
    label: "Instagram",
  },
  {
    href: "https://www.facebook.com/profile.php?id=61585630002870",
    icon: "fa-brands fa-facebook-f",
    label: "Facebook",
  },
  {
    href: "https://www.linkedin.com/company/promopact-marketing-india-pvt-ltd/",
    icon: "fa-brands fa-linkedin-in",
    label: "LinkedIn",
  },
  { href: "https://www.youtube.com/@promopact", icon: "fa-brands fa-youtube", label: "YouTube" },
];

/** Links that leave the site open in a new tab; phone and email links do not. */
const newTab = (href: string) =>
  href.startsWith("https") ? { target: "_blank", rel: "noopener" } : {};

export const metadata = pageMetadata("/contact-us");

export default function ContactUsPage() {
  return (
    <main className="ct-page">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;800&amp;display=swap"
        precedence="default"
      />
      <PageStyle name="contact-us" />
      <PageStyle name="contact-form" />
      <PageSchema path="/contact-us" />

      <section className="ct-hero">
        <div className="ct-container ct-hero-grid">
          <div>
            <SectionTitle as="h1" size="large" dark>
              Let’s Build Something <Accent>Great Together</Accent>
            </SectionTitle>
            <p>
              Have a project in mind? We’d love to hear from you. Our team is ready to help your
              brand grow.
            </p>
          </div>
          <div className="ct-orbit" aria-hidden="true">
            <div className="ct-ring"></div>
            <div className="ct-ring ct-ring-inner"></div>
            <div className="ct-plane">
              <i className="fa-solid fa-paper-plane"></i>
            </div>
            <span className="ct-dot">
              <i className="fa-brands fa-whatsapp"></i>
            </span>
            <span className="ct-dot">
              <i className="fa-solid fa-envelope"></i>
            </span>
            <span className="ct-dot">
              <i className="fa-solid fa-phone"></i>
            </span>
            <span className="ct-dot">
              <i className="fa-solid fa-comments"></i>
            </span>
          </div>
        </div>
      </section>

      <div className="ct-container ct-channels">
        {CHANNELS.map(({ href, icon, color, title, value }) => (
          <a key={href} href={href} className="ct-channel" {...newTab(href)}>
            <span className="ct-channel-icon" style={{ background: color }}>
              <i className={icon} aria-hidden="true"></i>
            </span>
            <span>
              <strong>{title}</strong>
              {value}
            </span>
            <i className="fa-solid fa-arrow-right ct-arrow" aria-hidden="true"></i>
          </a>
        ))}
      </div>

      <section className="ct-container ct-main">
        <div className="ct-form-card" data-ct-reveal>
          <SectionTitle size="small">
            Send Us a <Accent>Message</Accent>
          </SectionTitle>
          <ContactForm />
        </div>

        <aside className="ct-next" data-ct-reveal>
          <h2>What happens next</h2>
          <ol>
            {STEPS.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="ct-chat">
            <h3>In a hurry?</h3>
            <p>Skip the form and message our team directly.</p>
            <a href={WHATSAPP} {...newTab(WHATSAPP)}>
              <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
            </a>
          </div>
          <div className="ct-social">
            <h3>Follow our work</h3>
            <div>
              {SOCIALS.map(({ href, icon, label }) => (
                <a key={href} href={href} aria-label={label} {...newTab(href)}>
                  <i className={icon} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="ct-container ct-visit" data-ct-reveal>
        <iframe
          title="Promopact Marketing office on Google Maps"
          src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <div className="ct-address">
          <SectionTitle size="small">
            Visit Our <Accent>Office</Accent>
          </SectionTitle>
          <address>{ADDRESS}</address>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`}
            className="ct-button"
            target="_blank"
            rel="noopener"
          >
            <i className="fa-solid fa-location-arrow" aria-hidden="true"></i> Get Directions
          </a>
        </div>
      </section>

      <RevealOnScroll selector="[data-ct-reveal]" activeClasses={["is-in"]} />
    </main>
  );
}
