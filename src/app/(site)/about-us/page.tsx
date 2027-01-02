import Link from "next/link";
import { StartProject } from "@/components/StartProject";
import { ClientLogos } from "@/components/home/ClientLogos";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { pageMetadata } from "@/lib/pages";
import { RANKINGS } from "@/lib/seo";
import { SERVICES } from "@/lib/services";

export const metadata = pageMetadata("/about-us");

/** Clients and projects are from the catalogue; the keyword figure matches the homepage. */
const STATS = [
  { figure: "300+", label: "clients" },
  { figure: "600+", label: "projects" },
  { figure: "9,000+", label: "keywords on page 1 of Google" },
  { figure: String(SERVICES.length), label: "services, one team" },
];

const WORK = [
  { src: "/img/work/atal-hose.webp", label: "Website for Atal Hose", href: "/website-development" },
  { src: "/img/photoshoot/sunscreen.webp", label: "Product shoot for a sunscreen", href: "/product-shoot" },
  { src: "/img/social-work/x-guard-1.webp", label: "Social media for X-Guard", href: "/social-media" },
  { src: "/img/photoshoot/fes-box.webp", label: "Packaging for FES", href: "/brand-kit-designing" },
  { src: "/img/ads/alfa-elevators.webp", label: "Ads for Alfa Elevators", href: "/ads-management" },
];

const RESULTS = RANKINGS.slice(0, 5);

export default function AboutUsPage() {
  return (
    <>
      <PageStyle name="about-us" />
      <PageSchema path="/about-us" />
      <main className="ab">
        <section className="ab-hero">
          <div className="ab-wrap ab-hero-grid">
            <div className="ab-hero-text">
              <h1>
                Your vision, <span>beautifully scaled.</span>
              </h1>
              <p>
                At Promopact, we blend fresh creative ideas with sharp data to make your brand the
                most talked-about name in the market. While others look for clicks, we build real
                fame and massive success.
              </p>
              <div className="ab-actions">
                <Link href="/catalog" className="ab-btn">
                  See Our Catalog
                </Link>
                <StartProject className="ab-btn ab-btn-ghost">
                  Work With Us
                </StartProject>
              </div>
            </div>
            <img
              className="ab-hero-art"
              src="/img/catalog/who-we-are.webp"
              alt="Promopact Marketing — who we are"
              title="About Promopact Marketing"
              width={980}
              height={965}
              fetchPriority="high"
            />
          </div>
          <dl className="ab-wrap ab-stats">
            {STATS.map(({ figure, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{figure}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ab-wrap ab-section">
          <div className="ab-head">
            <SectionTitle>
              People decide. <Accent>Technology helps.</Accent>
            </SectionTitle>
            <p>
              We use intelligent technology to analyse data, trends and consumer behaviour, but
              humans, not machines, make all of the decisions. That keeps our marketing authentic
              and worth trusting. Here is some of it.
            </p>
          </div>
          <div className="ab-work">
            {WORK.map(({ src, label, href }) => (
              <Link key={src} href={href}>
                <img src={src} alt={label} title={label} loading="lazy" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="ab-wrap ab-purpose">
          <div>
            <SectionTitle dark>
              Our <Accent>Vision</Accent>
            </SectionTitle>
            <p>
              To be the ultimate growth engine that turns ambitious businesses into iconic,
              market-leading brands across the digital world.
            </p>
          </div>
          <div>
            <SectionTitle dark>
              Our <Accent>Mission</Accent>
            </SectionTitle>
            <p>
              To be the single, complete core where your brand’s entire marketing journey is
              shaped. We bring strategy, storytelling, influencers and performance ads together
              under one central roof, giving our partners a unified, effortless path to market
              dominance.
            </p>
          </div>
        </section>

        <section className="ab-wrap ab-section ab-split">
          <div className="ab-sticky">
            <SectionTitle>
              Everything your brand needs, <Accent>one team</Accent>
            </SectionTitle>
            <p>
              From the first website to the next campaign, the same people know your brand and your
              goals.
            </p>
          </div>
          <ul className="ab-services">
            {SERVICES.map(({ href, label, icon }) => (
              <li key={href}>
                <Link href={href}>
                  <i className={icon} aria-hidden="true"></i>
                  {label}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="ab-results">
          <div className="ab-wrap ab-split">
            <div>
              <SectionTitle>
                Results we can <Accent>show you</Accent>
              </SectionTitle>
              <p>
                Keywords on page 1 of Google in December 2026, compared with our first check in
                August or September 2026.
              </p>
              <Link href="/google-ai-modeling" className="ab-link">
                See all SEO results <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </div>
            <ul className="ab-bars">
              {RESULTS.map(({ name, before, after, tracked }) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>
                    {before} to <b>{after}</b> of {tracked}
                  </span>
                  <div aria-hidden="true">
                    <i style={{ width: `${(after / tracked) * 100}%` }}></i>
                    <i style={{ width: `${(before / tracked) * 100}%` }}></i>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PunchLine page="about" />

        <ClientLogos />

        <section className="ab-wrap ab-cta">
          <SectionTitle dark size="large">
            Ready to <Accent>grow?</Accent>
          </SectionTitle>
          <p>Meet us at Pearls Business Park, Netaji Subhash Place, New Delhi, or send a message.</p>
          <div className="ab-actions">
            <StartProject className="ab-btn">
              Work With Us
            </StartProject>
            <a href="tel:+919211990110" className="ab-btn ab-btn-ghost">
              +91-9211990110
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
