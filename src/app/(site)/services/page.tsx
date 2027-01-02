import Link from "next/link";
import { PageSchema } from "@/components/JsonLd";
import { PostDeck } from "@/components/PostDeck";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { StartProject } from "@/components/StartProject";
import { pageMetadata } from "@/lib/pages";
import { SERVICES } from "@/lib/services";
import styles from "./services.module.css";

export const metadata = pageMetadata("/services");

type Detail = {
  title: string;
  text: string;
  points: string[];
  /** Two pictures in public/img, back and front. Without them, the social media carousel is shown. */
  photos?: [string, string];
  alt?: string;
};

const DETAILS: Record<string, Detail> = {
  "/website-development": {
    title: "Website Development",
    text: "Custom websites that load fast, work on every phone and are built for Google to read.",
    points: ["Mobile-friendly", "Fast loading", "SEO-friendly structure"],
    photos: ["work/kinny-tablet", "work/light-hut-tablet"],
    alt: "Websites we built for Kinny and Light-Hut",
  },
  "/shopify-development": {
    title: "Shopify Development",
    text: "Your online store designed, built and looked after, from the first product to the first parcel.",
    points: ["Store setup and theme", "Payments and shipping", "Migration and SEO"],
    photos: ["shopify/rupika-gold-earrings", "shopify/rupika-mobile"],
    alt: "The Rupika jewellery store on a phone, with one of its product photos",
  },
  "/social-media": {
    title: "Social Media",
    text: "Posts people stop for. We plan the content, design it and publish it on your channels.",
    points: ["Content planning", "Post design", "Publishing"],
  },
  "/google-ai-modeling": {
    title: "Google AI Modeling",
    text: "Be the business nearby customers find first when they search for what you sell.",
    points: ["AI-powered local search", "Accurate listings", "Location-based content"],
    photos: ["opt/gm2", "opt/gm1"],
    alt: "Illustrations of Google search and local listings",
  },
  "/ads-management": {
    title: "Performance Marketing",
    text: "Ads on Google, Facebook and Instagram, planned around your audience and your budget.",
    points: ["Google Ads", "Facebook and Instagram ads", "Budget planning"],
    photos: ["ads/alfa-elevators", "ads/varah-nutrition"],
    alt: "Ads for Alfa Elevators and VarahVet",
  },
  "/youtube-management": {
    title: "YouTube Management",
    text: "We set up your channel, publish your videos and help the right viewers find them.",
    points: ["Channel setup", "Video SEO", "Paid promotion"],
    photos: ["youtube/mediplus-tablet", "youtube/mediplus-mobile"],
    alt: "YouTube video and Shorts design concepts for Mediplus India",
  },
  "/brand-kit-designing": {
    title: "Brand Kit Designing",
    text: "One look for your brand everywhere, from the logo to the box your product comes in.",
    points: ["Logo and colours", "Typography", "Packaging and templates"],
    photos: ["photoshoot/fes-cafe", "photoshoot/fes-tub"],
    alt: "The FES brand on a cafe shopfront and an ice cream tub",
  },
  "/awards-celebrity-management": {
    title: "Awards & Celebrity Management",
    text: "Celebrity appearances, endorsements and award events, planned and managed for you.",
    points: ["Celebrity appearances", "Endorsements", "Award events"],
    photos: ["opt/a", "opt/aa"],
    alt: "A stage performance and a winner holding a golden trophy",
  },
  "/influencer-marketing": {
    title: "Influencer Marketing",
    text: "Creators matched to your niche, talking to the customers you want to reach.",
    points: ["Creator matching", "Campaign planning", "Reels"],
    photos: ["influencers/reels/DgSNhtBzyBe", "influencers/reels/DU28hyKE8gO"],
    alt: "Reels by @seemamehtasm and @yc.india.official",
  },
  "/product-shoot": {
    title: "Product Shoot",
    text: "Photos and videos that make your product look as good as it is.",
    points: ["Online stores", "Catalogues", "Social media and ads"],
    photos: ["photoshoot/bottles", "photoshoot/sunscreen"],
    alt: "Product photos of cosmetic bottles and Trust sunscreen",
  },
};

const LIST = SERVICES.map(({ href, icon }) => ({ href, icon, id: href.slice(1), ...DETAILS[href] }));

export default function ServicesPage() {
  return (
    <main className={styles.page}>
      <PageSchema path="/services" />

      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div>
            <SectionTitle as="h1" size="large" dark>
              Everything your brand needs, <Accent>one team</Accent>
            </SectionTitle>
            <p>
              Pick one service or let us run them together. Your website, ads, social media and
              shoots all come from the same people.
            </p>
            <div className={styles.actions}>
              <StartProject className={styles.primary}>Start a project</StartProject>
              <a className={styles.secondary} href="https://wa.me/919211990110" target="_blank" rel="noopener">
                <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
              </a>
            </div>
          </div>
          <nav className={styles.index} aria-label="Services on this page">
            {LIST.map(({ id, icon, title }) => (
              <a key={id} href={`#${id}`}>
                <i className={icon} aria-hidden="true"></i>
                {title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className={styles.list}>
        {LIST.map(({ href, id, icon, title, text, points, photos, alt }) => (
          <section key={id} id={id} className={styles.service} data-enter>
            <div className={styles.visual}>
              {photos ? (
                <div className={styles.photos}>
                  <img src={`/img/${photos[0]}.webp`} alt={`${title} showcase`} title={`${title} showcase`} loading="lazy" />
                  <img src={`/img/${photos[1]}.webp`} alt={alt} title={title} loading="lazy" />
                </div>
              ) : (
                <PostDeck />
              )}
            </div>
            <div className={styles.copy}>
              <i className={`${icon} ${styles.icon}`} aria-hidden="true"></i>
              <h2>{title}</h2>
              <p>{text}</p>
              <ul>
                {points.map((point) => (
                  <li key={point}>
                    <i className="fa-solid fa-check" aria-hidden="true"></i> {point}
                  </li>
                ))}
              </ul>
              <div className={styles.links}>
                <StartProject service={href} label={`Enquire about ${title}`}>
                  Enquire now
                </StartProject>
                <Link href={href} aria-label={`See ${title}`}>
                  See this service <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className={styles.closing}>
        <SectionTitle dark>
          Not sure <Accent>where to start?</Accent>
        </SectionTitle>
        <p>Tell us about your business and we will suggest the right plan.</p>
        <div className={styles.actions}>
          <StartProject className={styles.primary}>Start a project</StartProject>
          <Link className={styles.secondary} href="/software">
            Looking for business software?
          </Link>
        </div>
      </section>
      <RevealOnScroll selector="[data-enter]" activeClasses={["is-in"]} />
    </main>
  );
}
