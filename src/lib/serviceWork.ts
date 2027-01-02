type Photo = { src: string; alt: string };
/** One photo fills the card. Two stand side by side. */
export type Slide = [Photo] | [Photo, Photo];

const photo = (src: string, alt: string): Photo => ({ src: `/img/${src}.webp`, alt });

/** Puts an even number of photos side by side, two at a time. */
const pairs = (photos: Photo[]): Slide[] =>
  Array.from({ length: photos.length / 2 }, (_, i) => [photos[i * 2], photos[i * 2 + 1]]);

const website = (file: string, name: string) => photo(`work/${file}-tablet`, `${name} website`);

/** Each has six posts: public/img/social-work/<file>-1.webp to -6.webp. */
const SOCIAL_CLIENTS = [
  ["mediplus", "Mediplus"],
  ["x-guard", "X-Guard"],
  ["light-hut", "Light-Hut"],
  ["apl", "APL Print Pack"],
];

const channelConcept = (file: string, name: string): Slide => [
  photo(`youtube/${file}-tablet`, `YouTube video page design concept for ${name}`),
  photo(`youtube/${file}-mobile`, `YouTube Shorts design concept for ${name}`),
];

/** Client work shown on the homepage service cards. */
export const SERVICE_WORK = {
  website: [
    [photo("work/fan-air", "Fan Air India website")],
    ...pairs([
      website("light-hut", "Light-Hut"),
      website("kinny", "Kinny"),
      website("jyoti-equipment", "Jyoti Equipments"),
      website("kee-diagnostics", "Kee Diagnostics"),
      website("x-guard", "X-Guard PPFilm"),
      website("sb-machinery", "SB Machinery"),
      website("santosh-nursery", "Santosh Nursery"),
      website("startech-fibres", "Startech Fibres"),
      website("asva", "ASVA India"),
      website("green-vidyut", "Green Vidyut"),
      website("hybrid-packaging", "Hybrid Packaging"),
      website("roadeez", "Roadeez"),
      website("autologic", "Autologic Industries"),
      website("ganpati-fastners", "Ganpati Fastners"),
      website("vartitva-health", "Vartitva Health"),
      website("edzio", "Edzio Global"),
    ]),
  ],
  shopify: pairs([
    photo("shopify/rupika-mobile", "Rupika Shopify store on a phone"),
    photo("shopify/rikaya-mobile", "Rikaya Shopify store on a phone"),
    photo("shopify/rupika-gold-chains-and-necklaces", "Gold chain from the Rupika store"),
    photo("shopify/rupika-gold-earrings", "Gold earrings from the Rupika store"),
    photo("shopify/rupika-gold-pendants", "Gold pendant from the Rupika store"),
    photo("shopify/rupika-silver-jewellery", "Silver necklace from the Rupika store"),
    photo("shopify/rupika-silver-religious-articles", "Silver devotional coins from the Rupika store"),
    photo("shopify/rupika-silver-gifts-and-utensils", "Silver gift dishes from the Rupika store"),
  ]),
  // One post from every client, then the next one from each.
  social: pairs(
    [1, 2, 3, 4, 5, 6].flatMap((n) =>
      SOCIAL_CLIENTS.map(([file, name]) => photo(`social-work/${file}-${n}`, `${name} post`)),
    ),
  ),
  influencer: pairs([
    photo("influencers/reels/DgSNhtBzyBe", "Hair colour reel by @seemamehtasm"),
    photo("influencers/reels/DU28hyKE8gO", "Sun protection reel by @yc.india.official"),
    photo("influencers/reels/C_h39HQPt8b", "Skincare reel by @sonali_5_singh"),
    photo("influencers/reels/DT5MgKsk8XT", "Vitamin C lotion reel by @yc.india.official"),
  ]),
  ads: pairs([
    photo("ads/varah-nutrition", "VarahVet ad"),
    photo("ads/alfa-elevators", "Alfa Elevators ad"),
    photo("ads/varah-story", "Varah Healthcare story ad"),
    photo("ads/alfa-story", "Alfa Elevators story ad"),
  ]),
  youtube: [
    [photo("youtube/jb-microscope-channel", "JB Microscope YouTube channel")],
    channelConcept("x-guard", "X-Guard PPF"),
    channelConcept("mediplus", "Mediplus India"),
    [photo("youtube/sb-machinery-channel", "SB Machinery YouTube channel")],
    channelConcept("light-hut", "Light-Hut"),
    channelConcept("apl", "APL Print Pack"),
  ],
  brand: pairs([
    photo("photoshoot/fes-tub", "FES ice cream tub"),
    photo("photoshoot/fes-carrier", "FES carrier holding two cups"),
    photo("photoshoot/fes-box", "FES dessert box filled with brownies"),
    photo("photoshoot/fes-cafe", "FES cafe shopfront"),
  ]),
  awards: pairs([
    photo("opt/award2", "India 5000 Best MSME Awards trophy and certificate"),
    photo("opt/aa", "Winner holding a golden trophy"),
    photo("opt/a", "Performer on stage in front of a crowd"),
    photo("opt/award2", "India 5000 Best MSME Awards trophy and certificate"),
  ]),
  product: pairs([
    photo("photoshoot/sunscreen", "Two Trust SPF 50 sunscreen tubes on a woven mat"),
    photo("photoshoot/studio", "Studio table with lights set up for a product shoot"),
    photo("photoshoot/jars", "Labelled glass jars with copper lids"),
    photo("photoshoot/lip-butter", "Four lip butter tubs"),
    photo("photoshoot/bottles", "White cosmetic bottles balanced on stones"),
    photo("photoshoot/bottles-set", "Set of white skincare bottles"),
  ]),
} satisfies Record<string, Slide[]>;
