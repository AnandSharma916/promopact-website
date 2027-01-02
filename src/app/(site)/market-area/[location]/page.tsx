import { Accent, SectionTitle } from "@/components/SectionTitle";
import type { Metadata } from "next";
import Link from "next/link";
import { StartProject } from "@/components/StartProject";
import { notFound } from "next/navigation";
import { BreadcrumbSchema, ServiceSchema } from "@/components/JsonLd";
import { LocationArt } from "@/components/LocationArt";
import { PageStyle } from "@/components/PageStyle";
import { getLocation, LOCATIONS } from "@/lib/locations";
import { buildMetadata } from "@/lib/pages";

type Props = { params: Promise<{ location: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => LOCATIONS.map(({ slug }) => ({ location: slug }));

const listFormat = new Intl.ListFormat("en-GB", { type: "conjunction" });

/** The other services, titled with the phrases from the client's keyword sheet. */
const SERVICE_CARDS = [
  { href: "/website-development", title: "Web development company", text: "Websites and online stores built with React, Next.js, Node.js, Python and Java." },
  { href: "/social-media", title: "Social media management agency", text: "Content planning, design and posting for your social channels." },
  { href: "/ads-management", title: "Google Ads and Meta Ads agency", text: "Paid campaigns targeted by place, audience and budget." },
  { href: "/youtube-management", title: "YouTube channel management", text: "Channel setup, video optimisation and regular publishing." },
  { href: "/brand-kit-designing", title: "Brand identity design", text: "Logo, colours, typography and templates your team can reuse." },
  { href: "/awards-celebrity-management", title: "Awards and celebrity management", text: "Celebrity appearances, endorsements and award events." },
  { href: "/influencer-marketing", title: "Influencer marketing agency", text: "Creators matched to your niche and the customers you want." },
  { href: "/product-shoot", title: "Product photography services", text: "Product photos and videos for online stores, catalogues and ads." },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const location = getLocation((await params).location);
  if (!location) return {};
  const place = location.inText ?? location.name;
  return buildMetadata(
    `/market-area/${location.slug}`,
    `Google AI Modeling & Marketing in ${place} | Promopact`,
    `Google AI modeling, websites, social media and ads for businesses in ${place}, including ${listFormat.format(location.areas.slice(0, 3))}.`,
  );
}

export default async function LocationPage({ params }: Props) {
  const location = getLocation((await params).location);
  if (!location) notFound();
  const { areas, languages, industries } = location;
  const place = location.inText ?? location.name;

  return (
    <main className="ma-page">
      <PageStyle name="market-area" />
      <BreadcrumbSchema
        trail={[
          { name: "AI Modeling Locations", path: "/market-area" },
          { name: location.name, path: `/market-area/${location.slug}` },
        ]}
      />
      <ServiceSchema
        name="Google AI Modeling"
        path={`/market-area/${location.slug}`}
        description={`Google AI modeling and digital marketing for businesses in ${place}.`}
        areaServed={location.name}
      />
      <section className="ma-hero">
        <div className="ma-wrap ma-split">
          <div>
          <Link href="/market-area" className="ma-back">
            All AI modeling locations
          </Link>
          <h1>
            Google AI modeling and digital marketing in{" "}
            <span className="ma-gradient">{place}</span>
          </h1>
          <p>
            We help businesses in {listFormat.format(areas.slice(0, 3))} get found on Google and
            turn searches into enquiries.
          </p>
          <StartProject className="ma-btn">
            Get a quote
          </StartProject>
          </div>
          <LocationArt places={areas} />
        </div>
      </section>

      <section className="ma-section">
        <div className="ma-wrap ma-split">
          <div>
            <SectionTitle>Google AI modeling in <Accent>{place}</Accent></SectionTitle>
            <p className="ma-lead">
              AI modeling keeps your listings, page titles and content in step with what people
              nearby are searching for.
            </p>
            <ul className="ma-points">
              <li>
                <strong>Local pages and listings</strong> for the places you serve, such as{" "}
                {listFormat.format(areas)}.
              </li>
              <li>
                <strong>Search terms by language,</strong> planned around{" "}
                {listFormat.format(languages)}.
              </li>
              <li>
                <strong>Content for your trade.</strong> Key sectors here include{" "}
                {listFormat.format(industries)}.
              </li>
              <li>
                <strong>Consistent business details,</strong> with the same name, address and phone
                number everywhere you are listed.
              </li>
            </ul>
            <Link href="/google-ai-modeling" className="ma-link">
              How Google AI modeling works
            </Link>
          </div>
          <img src="/img/opt/gm1.webp" alt={`Google AI modeling in ${place}`} title={`Google AI Modeling in ${place}`} />
        </div>
      </section>

      <section className="ma-section ma-tint">
        <div className="ma-wrap">
          <SectionTitle>More services in <Accent>{place}</Accent></SectionTitle>
          <ul className="ma-grid ma-grid-wide">
            {SERVICE_CARDS.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="ma-card">
                  <h3>
                    {s.title} in {place}
                  </h3>
                  <p>{s.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ma-section">
        <div className="ma-wrap">
          <div className="ma-cta">
            <div>
              <SectionTitle dark>Planning a campaign in <Accent>{place}?</Accent></SectionTitle>
              <p>Our team works from New Delhi and can plan your project by phone and email.</p>
            </div>
            <div className="ma-cta-actions">
              <StartProject>Contact us</StartProject>
              <a href="https://wa.me/919211990110" target="_blank" rel="noopener">
                <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
