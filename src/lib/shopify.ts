export type ShopifyStore = {
  name: string;
  url: string;
  industry: string;
  about: string;
  /** Screenshots of the live store, several screens long, so the mockups can scroll. */
  desktop: string;
  mobile: string;
  highlights: string[];
  /** Collections or products to link to. */
  collections: { label: string; image: string; href: string }[];
};

/** Client stores shown on /shopify-development. Add an entry here to show another store. */
export const SHOPIFY_STORES: ShopifyStore[] = [
  {
    name: "Rikaya Care",
    url: "https://rikayacare.com/",
    industry: "Natural Hair Colour",
    about:
      "Rikaya is a hair colour brand inspired by Ayurvedic and botanical ingredients. Its Shopify store sells the Natural Hair Colour Kit and the Premium Value Pack, each in three shades.",
    desktop: "/img/scroll/rikaya-desktop.webp",
    mobile: "/img/scroll/rikaya-mobile.webp",
    highlights: [
      "Shop by shade, with quick view on products",
      "Before and after slider on the homepage",
      "How to use guide and FAQs for first-time buyers",
      "Order tracking and WhatsApp chat",
    ],
    collections: [
      ["Hair Colour Kit, Natural Black", "rikaya-natural-hair-colour-natural-black"],
      ["Hair Colour Kit, Dark Brown", "rikaya-natural-hair-colour-dark-brown-kit"],
      ["Hair Colour Kit, Medium Brown", "rikaya-natural-hair-colour-medium-brown-kit"],
      ["Value Pack, Natural Black", "rikaya-premium-value-pack-natural-black"],
      ["Value Pack, Dark Brown", "rikaya-premium-value-pack-dark-brown"],
      ["Value Pack, Medium Brown", "rikaya-premium-value-pack-medium-brown"],
    ].map(([label, handle]) => ({
      label,
      image: `/img/shopify/${handle}.webp`,
      href: `https://rikayacare.com/products/${handle}`,
    })),
  },
  {
    name: "Rupika Store",
    url: "https://rupikastore.com/",
    industry: "Gold & Silver Jewellery",
    about:
      "Rupika Store is a Delhi jewellery brand owned by Jain Abhushan Bhandar. Its Shopify store brings 22K gold jewellery, 925 silver and pure silver devotional coins to customers in India and abroad.",
    desktop: "/img/scroll/rupika-desktop.webp",
    mobile: "/img/scroll/rupika-mobile.webp",
    highlights: [
      "Shop by category, from gold pendants to silver gifts",
      "Country and currency selector for overseas buyers",
      "Coupon offers, wishlist, compare and quick view",
      "BIS and GST certificates shown on the homepage",
    ],
    collections: [
      ["Gold Chains & Necklaces", "gold-chains-and-necklaces"],
      ["Gold Earrings", "gold-earrings"],
      ["Gold Pendants", "gold-pendants"],
      ["Silver Jewellery", "silver-jewellery"],
      ["Silver Religious Articles", "silver-religious-articles"],
      ["Silver Gifts & Utensils", "silver-gifts-and-utensils"],
    ].map(([label, handle]) => ({
      label,
      image: `/img/shopify/rupika-${handle}.webp`,
      href: `https://rupikastore.com/collections/${handle}`,
    })),
  },
];

export const SHOPIFY_SERVICES = [
  { icon: "fa-solid fa-store", title: "Store Setup", text: "Products, collections, menus, policies and domain, set up and ready to sell." },
  { icon: "fa-solid fa-palette", title: "Theme Design", text: "A theme styled around your brand, with banners and sections you can edit yourself." },
  { icon: "fa-solid fa-credit-card", title: "Payments & Shipping", text: "Payment gateways, shipping rates and tax settings configured for where you sell." },
  { icon: "fa-solid fa-puzzle-piece", title: "Apps & Integrations", text: "Reviews, wishlist, WhatsApp and marketing apps, added only where they help." },
  { icon: "fa-solid fa-right-left", title: "Move to Shopify", text: "Shift products, customers and orders from your current website to Shopify." },
  { icon: "fa-solid fa-magnifying-glass-chart", title: "Speed, SEO & Tracking", text: "Lighter pages, clean product SEO, and analytics connected to your ads." },
];

export const SHOPIFY_STEPS = [
  { icon: "fa-solid fa-comments", title: "Plan", text: "We learn your products, customers and goals." },
  { icon: "fa-solid fa-pen-ruler", title: "Design", text: "You approve the look before we build." },
  { icon: "fa-solid fa-box-open", title: "Build", text: "We add products, payments and shipping, then test." },
  { icon: "fa-solid fa-rocket", title: "Launch", text: "Your store goes live and your team learns to run it." },
];

export const SHOPIFY_FAQS = [
  { q: "Can I manage the store myself after launch?", a: "Yes. Shopify's admin lets you add products, change prices and handle orders without code. We walk your team through it at launch." },
  { q: "Is the Shopify subscription included?", a: "Shopify charges its own monthly plan, and some apps have fees too. These are separate from our work, and we help you pick only what you need." },
  { q: "Can you improve my existing Shopify store?", a: "Yes. We can redesign the theme, add features, fix problems or improve speed and SEO on a store that is already live." },
  { q: "Can I sell outside India?", a: "Yes. Shopify supports multiple countries and currencies. The options available depend on your plan and payment gateway." },
];
