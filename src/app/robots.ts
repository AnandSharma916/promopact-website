import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/pages";

/**
 * Served at /robots.txt. The invoice and thank-you pages are kept out of search with a
 * noindex tag instead: a crawler has to be able to open a page to see that tag.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
