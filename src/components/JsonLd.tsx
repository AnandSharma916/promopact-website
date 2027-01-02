import { PAGES, SITE_NAME, SITE_URL, type PagePath } from "@/lib/pages";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Structured data for search engines. "<" is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}

/** Who we are; on every page of the main site. Keep it in step with the footer. */
export function OrganizationSchema() {
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "ProfessionalService",
            "@id": ORGANIZATION_ID,
            name: SITE_NAME,
            legalName: "Promopact Marketing India Pvt. Ltd.",
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/img/logo.png`,
            image: `${SITE_URL}/img/og.png`,
            email: "info@promopact.in",
            telephone: "+91-9211990110",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "1003, 10th Floor, Pearls Business Park, Near Fun Cinema, Netaji Subhash Place",
              addressLocality: "New Delhi",
              addressRegion: "Delhi",
              postalCode: "110034",
              addressCountry: "IN",
            },
            sameAs: [
              "https://www.instagram.com/promopactmarketing_/",
              "https://www.facebook.com/profile.php?id=61585630002870",
              "https://www.linkedin.com/company/promopact-marketing-india-pvt-ltd/",
              "https://www.youtube.com/@promopact",
            ],
          },
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            inLanguage: "en-IN",
            publisher: { "@id": ORGANIZATION_ID },
          },
        ],
      }}
    />
  );
}

type Crumb = { name: string; path: string };

/** The page's place in the site: Home, then each page down to this one. */
export function BreadcrumbSchema({ trail }: { trail: Crumb[] }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "/" }, ...trail].map(({ name, path }, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: SITE_URL + path,
        })),
      }}
    />
  );
}

export function ServiceSchema({
  name,
  path,
  description,
  areaServed = "India",
}: Crumb & { description: string; areaServed?: string }) {
  return (
    <JsonLd
      data={{
        "@type": "Service",
        name,
        serviceType: name,
        description,
        url: SITE_URL + path,
        areaServed,
        provider: { "@id": ORGANIZATION_ID },
      }}
    />
  );
}

export function FaqSchema({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@type": "FAQPage",
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }}
    />
  );
}

/** Structured data for a page listed in lib/pages. */
export function PageSchema({ path }: { path: PagePath }) {
  const page: { name: string; description: string; service?: boolean } = PAGES[path];
  return (
    <>
      <BreadcrumbSchema trail={[{ name: page.name, path }]} />
      {page.service && (
        <ServiceSchema name={page.name} path={path} description={page.description} />
      )}
    </>
  );
}
