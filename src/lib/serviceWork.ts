type Photo = { src: string; alt: string };
/** One photo fills the card. Two stand side by side. */
export type Slide = [Photo] | [Photo, Photo];

const photo = (src: string, alt: string): Photo => ({ src: `/img/${src}.webp`, alt });

/** Client work shown on the homepage service cards. */
export const SERVICE_WORK = {
  social: [
    [photo("social-work/x-guard-1", "X-Guard post"), photo("social-work/light-hut-5", "Light-Hut post")],
    [photo("social-work/rikaya-2", "Rikaya post"), photo("social-work/mediplus-1", "Mediplus post")],
    [photo("social-work/apl-1", "APL Print Pack post"), photo("social-work/x-guard-3", "X-Guard post")],
  ],
  influencer: [
    [
      photo("influencers/skindoc-jyotsna", "Reel by @skindoc_jyotsna for Rikaya"),
      photo("influencers/amay-tyagi", "Reel by @amay_tyagi2024 for Rikaya"),
    ],
    [
      photo("packaging/rikaya-tube-natural-black", "Rikaya hair colour tube"),
      photo("influencers/skindoc-jyotsna", "Reel by @skindoc_jyotsna for Rikaya"),
    ],
    [
      photo("influencers/amay-tyagi", "Reel by @amay_tyagi2024 for Rikaya"),
      photo("packaging/rikaya-box-natural-black", "Rikaya hair colour box"),
    ],
  ],
  ads: [
    [photo("ads/varah-nutrition", "VarahVet ad"), photo("ads/alfa-elevators", "Alfa Elevators ad")],
    [photo("ads/rikaya-sale", "Rikaya winter sale ad"), photo("ads/rikaya-care", "Rikaya ad")],
    [photo("ads/varah-story", "Varah Healthcare story ad"), photo("ads/alfa-story", "Alfa Elevators story ad")],
  ],
  youtube: [
    [photo("youtube/jb-microscope-channel", "JB Microscope YouTube channel")],
    [photo("youtube/sb-machinery-channel", "SB Machinery YouTube channel")],
  ],
  brand: [
    [photo("packaging/rikaya-poster", "Rikaya packaging design")],
    [
      photo("packaging/rikaya-box-dark-brown", "Rikaya box in Dark Brown"),
      photo("packaging/rikaya-box-medium-brown", "Rikaya box in Medium Brown"),
    ],
  ],
  awards: [
    [photo("opt/award2", "India 5000 Best MSME Awards trophy and certificate")],
    [photo("opt/aa", "Winner holding a golden trophy")],
    [photo("opt/a", "Performer on stage in front of a crowd")],
  ],
  product: [
    [
      photo("packaging/rikaya-tube-medium-brown", "Rikaya tube in Medium Brown"),
      photo("packaging/rikaya-tube-dark-brown", "Rikaya tube in Dark Brown"),
    ],
    [
      photo("shopify/rikaya-natural-hair-colour-natural-black", "Rikaya Natural Hair Colour Kit"),
      photo("shopify/rikaya-premium-value-pack-natural-black", "Rikaya Premium Value Pack"),
    ],
  ],
} satisfies Record<string, Slide[]>;
