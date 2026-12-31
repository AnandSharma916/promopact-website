import type { MetadataRoute } from "next";
import { LOCATIONS } from "@/lib/locations";
import { PAGES, SITE_URL } from "@/lib/pages";
import { SOFTWARE, softwareHref } from "@/lib/software";

/** Served at /sitemap.xml. New services, software and locations are added automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.keys(PAGES),
    ...SOFTWARE.map(({ slug }) => softwareHref(slug)),
    ...LOCATIONS.map(({ slug }) => `/market-area/${slug}`),
  ].map((path) => ({ url: SITE_URL + path }));
}
