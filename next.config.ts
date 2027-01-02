import type { NextConfig } from "next";

const PAGES = [
  "about-us",
  "ads-management",
  "awards-celebrity-management",
  "brand-kit-designing",
  "contact-us",
  "google-ai-modeling",
  "influencer-marketing",
  "invoice",
  "privacy-policy",
  "product-shoot",
  "refund-policy",
  "social-media",
  "terms-and-condition",
  "website-development",
  "youtube-management",
].join("|");

const PEOPLE = "ashish-sharma|ayush-agrawal|keerti_Dutta";

const nextConfig: NextConfig = {
  // The site, cards and invoice have separate root layouts, so 404s need their own page.
  experimental: { globalNotFound: true },
  // Browsers keep images and videos for a day, then refresh them in the background.
  async headers() {
    const headers = [
      { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
    ];
    return [
      { source: "/img/:path*", headers },
      { source: `/:person(${PEOPLE})/img/:path*`, headers },
    ];
  },
  // Links to the old PHP/HTML addresses (search results, printed QR codes) keep working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/contact.php", destination: "/contact-us", permanent: true },
      { source: `/:page(${PAGES}).php`, destination: "/:page", permanent: true },
      { source: `/:person(${PEOPLE})/index.html`, destination: "/:person", permanent: true },
      {
        source: `/:person(${PEOPLE})/:page(services|thankyou).html`,
        destination: "/:person/:page",
        permanent: true,
      },
      { source: `/:person(${PEOPLE})/index.php`, destination: "/:person", permanent: true },
      {
        source: `/:person(${PEOPLE})/:page(services|thankyou).php`,
        destination: "/:person/:page",
        permanent: true,
      },
      // Common guesses and the .html form of the old addresses.
      { source: `/:page(${PAGES}).html`, destination: "/:page", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/catalogue", destination: "/catalog", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/form-handler.php", destination: "/contact-us", permanent: true },
      // Any other .php address goes to the homepage. Temporary, so it can still be changed.
      { source: "/:path(.*\\.php)", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
