import type { Metadata } from "next";

export const SITE_URL = "https://promopact.in";
export const SITE_NAME = "Promopact Marketing";

type PageInfo = {
  /** Short name, used in breadcrumbs and structured data. */
  name: string;
  title: string;
  description: string;
  /** Service pages are also described to search engines as a service we offer. */
  service?: boolean;
};

/** Every fixed page that search engines should list. The sitemap is built from this. */
export const PAGES = {
  "/": {
    name: "Home",
    title: "Digital Marketing Agency in Delhi | Promopact Marketing",
    description:
      "Websites, Shopify stores, social media, Google AI modeling, ads and branding from one team in Netaji Subhash Place, New Delhi. See client work and results.",
  },
  "/about-us": {
    name: "About Us",
    title: "About Us | Promopact Marketing, New Delhi",
    description:
      "Meet Promopact Marketing India Pvt Ltd, a New Delhi team combining creativity, technology and AI-driven insights to help brands grow online.",
  },
  "/catalog": {
    name: "Catalog",
    title: "Catalog of Our Work | Promopact Marketing",
    description:
      "Browse the Promopact Marketing catalog: websites, social media, logos, packaging and product shoots made for our clients. View online or download the PDF.",
  },
  "/contact-us": {
    name: "Contact Us",
    title: "Contact Us | Promopact Marketing, New Delhi",
    description:
      "Call +91-9211990110, message us on WhatsApp or visit our office at Pearls Business Park, Netaji Subhash Place, New Delhi. Tell us what your brand needs.",
  },
  "/services": {
    name: "Services",
    title: "Digital Marketing Services in Delhi | Promopact",
    description:
      "Website and Shopify development, social media, Google AI modeling, ads, YouTube, branding, influencers, events and product shoots from one New Delhi team.",
  },
  "/website-development": {
    name: "Website Development",
    title: "Website Development Company in Delhi | Promopact",
    description:
      "Custom, mobile-friendly websites with fast loading and an SEO-friendly structure. See websites we have built for clients and start yours with Promopact.",
    service: true,
  },
  "/shopify-development": {
    name: "Shopify Development",
    title: "Shopify Store Development | Promopact Marketing",
    description:
      "Shopify store setup, theme design, payments, shipping, migration and SEO. See two live stores and start yours with Promopact Marketing.",
    service: true,
  },
  "/social-media": {
    name: "Social Media Management",
    title: "Social Media Management Agency in Delhi | Promopact",
    description:
      "Content planning, post design and publishing for your social channels, by a team in New Delhi. See social media work we have designed for real clients.",
    service: true,
  },
  "/google-ai-modeling": {
    name: "Google AI Modeling",
    title: "Google AI Modeling & Local SEO | Promopact Marketing",
    description:
      "Get found by nearby customers with AI-powered local search, accurate listings and location-based content. See keyword and traffic results from our clients.",
    service: true,
  },
  "/ads-management": {
    name: "Performance Marketing",
    title: "Google Ads & Meta Ads Agency in Delhi | Promopact",
    description:
      "Performance marketing on Google, Facebook and Instagram, planned around your audience and budget. See ad campaigns we have run for clients.",
    service: true,
  },
  "/youtube-management": {
    name: "YouTube Management",
    title: "YouTube Channel Management Services | Promopact",
    description:
      "Channel setup, video SEO, publishing and paid promotion for your YouTube channel. See channels we manage and plan yours with Promopact Marketing.",
    service: true,
  },
  "/brand-kit-designing": {
    name: "Brand Kit Designing",
    title: "Brand Kit & Logo Design Agency in Delhi | Promopact",
    description:
      "Logo, colours, typography, packaging and templates that keep your brand consistent everywhere. See brand kits designed by Promopact Marketing.",
    service: true,
  },
  "/awards-celebrity-management": {
    name: "Awards & Celebrity Management",
    title: "Awards & Celebrity Management | Promopact Marketing",
    description:
      "Celebrity appearances, endorsements and award events, planned and managed by Promopact Marketing. Tell us about your event or campaign.",
    service: true,
  },
  "/influencer-marketing": {
    name: "Influencer Marketing",
    title: "Influencer Marketing Agency in Delhi | Promopact",
    description:
      "Work with creators matched to your niche and the customers you want to reach. See how Promopact Marketing plans and runs influencer campaigns.",
    service: true,
  },
  "/product-shoot": {
    name: "Product Shoot",
    title: "Product Photography & Shoots in Delhi | Promopact",
    description:
      "Product photos and videos for online stores, catalogues, social media and ads. Plan your product shoot with Promopact Marketing in New Delhi.",
    service: true,
  },
  "/software": {
    name: "Software",
    title: "Business Software: CRM, ERP & AI Chatbot | Promopact",
    description:
      "CRM, ERP, AI chatbot, WhatsApp automation, HRMS and mobile apps designed around the way your business works.",
  },
  "/market-area": {
    name: "AI Modeling Locations",
    title: "AI Modeling Locations | Promopact Marketing",
    description:
      "Google AI modeling, website development, social media and ads for businesses across India, the Middle East, Asia-Pacific and Europe.",
  },
  "/privacy-policy": {
    name: "Privacy Policy",
    title: "Privacy Policy | Promopact Marketing",
    description:
      "How Promopact Marketing India Pvt Ltd collects, uses, shares and protects your personal information.",
  },
  "/refund-policy": {
    name: "Refund Policy",
    title: "Refund Policy | Promopact Marketing",
    description:
      "When payments to Promopact Marketing India Pvt Ltd can be refunded, and how to ask for a refund.",
  },
  "/terms-and-condition": {
    name: "Terms and Conditions",
    title: "Terms and Conditions | Promopact Marketing",
    description:
      "The terms that apply when you use the website and services of Promopact Marketing India Pvt Ltd.",
  },
} satisfies Record<string, PageInfo>;

export type PagePath = keyof typeof PAGES;

/** Title, description, canonical address and social preview for one page. */
export function buildMetadata(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/img/og.png", width: 1200, height: 630, alt: SITE_NAME }];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const pageMetadata = (path: PagePath) =>
  buildMetadata(path, PAGES[path].title, PAGES[path].description);
