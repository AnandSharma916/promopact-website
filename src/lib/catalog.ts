/**
 * The company catalogue, cut into slides from public/company-profile-final.pdf.
 * Slide n is public/img/catalog/<nn>.webp, with a small <nn>-thumb.webp beside it.
 */
export const CATALOG_PDF = "/img/catalog/promopact-catalog.pdf";

/** What each slide shows, in order. */
export const CATALOG_SLIDES = [
  "Promopact Marketing: We build what stands out",
  "Who we are: 300+ clients and 600+ projects",
  "Our vision and our mission",
  "Our services: website development, social media, logos and packaging, product photography",
  "Web development: The 9th Corner website on a laptop",
  "The 9th Corner website on a phone and tablet",
  "Atal Hose website homepage",
  "Atal Hose website pages",
  "Roadeez website on a tablet",
  "Roadeez website in use",
  "Edzio Global website on a laptop",
  "Edzio Global website on every screen size",
  "Social media: X-Guard PPF posts",
  "Social media: Mediplus India posts",
  "Social media: Light-Hut posts",
  "Social media: APL Print Pack posts",
  "Social media: Bharat Machinery Solution posts",
  "Logos designed for our clients",
  "Packaging: Rikaya label design",
  "Packaging: Rikaya boxes and tubes",
  "Packaging: Rikaya box from flat design to finished pack",
  "Packaging: Sleepy Panda Mattress",
  "Packaging: FES Desserts",
  "Product photoshoot",
  "Our clientele",
  "Thank you: Together, we build brands that inspire success",
];

export const slideImage = (index: number, thumb = false) =>
  `/img/catalog/${String(index).padStart(2, "0")}${thumb ? "-thumb" : ""}.webp`;

/** `start` is the first slide of the chapter; it runs until the next one starts. */
export const CATALOG_CHAPTERS = [
  { label: "About", start: 0 },
  { label: "Websites", start: 4 },
  { label: "Social Media", start: 12 },
  { label: "Logos", start: 17 },
  { label: "Packaging", start: 18 },
  { label: "Product Shoot", start: 23 },
  { label: "Clients", start: 24 },
];

const shot = (file: string, alt: string) => ({ src: `/img/product-shoot/${file}.webp`, alt });

/** Rikaya pictures from the "Product photo" folder: styled scenes, then plain pack shots. */
export const PRODUCT_SCENES = [
  shot("tube-natural-black-powder", "Rikaya Natural Black tube in a burst of herbal powder"),
  shot("tube-dark-brown-herbs", "Rikaya Dark Brown tube with amla and dried herbs"),
  shot("box-dark-brown-still-life", "Rikaya Dark Brown value pack with flowers and herbs"),
  shot("tube-medium-brown-sunlight", "Rikaya Medium Brown tube on a sunlit wooden table"),
  shot("box-medium-brown-set", "Rikaya Medium Brown value pack with its leaflet and oil"),
];

export const PRODUCT_PACKS = [
  shot("tube-natural-black", "Kit, Natural Black"),
  shot("tube-dark-brown", "Kit, Dark Brown"),
  shot("tube-medium-brown", "Kit, Medium Brown"),
  shot("box-natural-black", "Value Pack, Natural Black"),
  shot("box-dark-brown", "Value Pack, Dark Brown"),
  shot("box-medium-brown", "Value Pack, Medium Brown"),
];
