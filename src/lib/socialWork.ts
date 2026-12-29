export type SocialWork = {
  /** Names the video, poster and post images in public/img/social-work. */
  file: string;
  /** For clients without a video: their Instagram page is animated live, using `<file>-logo.webp`. */
  profile?: { bio: string; site: string };
  name: string;
  handle: string;
  industry: string;
  about: string;
  /** Brand colour, light enough to read on black. */
  color: string;
  /** What each post image shows, in order: `<file>-1.webp` onwards. */
  posts: string[];
};

/** Instagram work shown on /social-media, from the Promopact portfolio PDF and clients' pages. */
export const SOCIAL_WORK: SocialWork[] = [
  {
    file: "rikaya",
    profile: { bio: "Rooted in Trust. Crafted by Nature", site: "rikayacare.com" },
    name: "Rikaya Care",
    handle: "rikayacare",
    industry: "Natural Hair Colour",
    about: "Deep greens, product close-ups and everyday family moments for a botanical hair colour brand. We also run its ads and influencer work.",
    color: "#8fc79a",
    posts: ["Winter sale", "Colour beyond ordinary", "The secret to beautiful black hair", "Be needy: you deserve haircare that works for you", "Can we talk about the damage caused by chemicals", "Where to find your Rikaya pack"],
  },
  {
    file: "x-guard",
    name: "X-Guard PPF",
    handle: "xguardppf",
    industry: "Paint Protection Film",
    about: "Dark, high-contrast posts that put the car first and make paint protection easy to understand.",
    color: "#ff4d5a",
    posts: ["Luxury looks, everyday protection", "Protect it before the first scratch", "Bring back your car's shine", "Built to perform", "Keep your car looking brand new", "The future of paint protection"],
  },
  {
    file: "mediplus",
    name: "Mediplus India",
    handle: "__mediplus__",
    industry: "Medical Devices",
    about: "A clean blue and white feed that mixes product explainers, healthcare facts and awareness days.",
    color: "#6ea8ff",
    posts: ["Engineered for smooth cannulation", "National Doctor's Day", "Clinical excellence trusted by professionals", "Precision that inspires confidence", "Healthcare myths vs facts", "Extension line with needle free connector"],
  },
  {
    file: "light-hut",
    name: "Light-Hut",
    handle: "lighthutdecorativesolutions",
    industry: "Decorative Lighting",
    about: "Warm, homely creatives that show each light in the kind of room it is made for.",
    color: "#e8b36a",
    posts: ["Illuminate your space with luxury", "Soft light, safer steps", "Timeless comfort", "Illuminate every corner with elegance", "Lighting that elevates every moment", "Light that transforms every space"],
  },
  {
    file: "apl",
    name: "APL Print Pack",
    handle: "apl_printpack",
    industry: "Adhesive Tapes",
    about: "Bold black and yellow posts that turn packaging tape into something worth stopping for.",
    color: "#f7c600",
    posts: ["Myths vs facts about packaging tapes", "Built to stick, designed to perform", "Stretch film", "Crepe paper masking tape", "Heavy-duty performance", "Every perfect finish begins here"],
  },
];
