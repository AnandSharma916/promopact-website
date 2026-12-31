/** Ads shown on /ads-management. The pictures are in public/img/ads. */
export type Ad = {
  image: string;
  alt: string;
  client: string;
  handle: string;
  /** `story` pictures fill the phone and already include the ad's own text and button. */
  format: "facebook" | "instagram" | "story";
  text?: string;
  title?: string;
  button?: string;
  /** As shown under the ad. */
  reactions?: number;
  comments?: number;
};

export const ADS: Ad[] = [
  {
    image: "varah-video",
    alt: "Varah Healthcare video ad with a presenter: Looking to build your own veterinary practice?",
    client: "Varah Healthcare",
    handle: "Varah healthcare",
    format: "facebook",
    text: "Looking to build your own veterinary practice? Take the first step with VarahVet.",
    title: "Build Your Veterinary Practice with VarahVet",
    button: "See details",
    reactions: 150,
    comments: 7,
  },
  {
    image: "alfa-elevators",
    alt: "Alfa Elevators ad: Smart elevators. Seamless journeys.",
    client: "Alfa Elevators",
    handle: "alfa.elevators",
    format: "instagram",
    text: "Upgrade every floor with Alfa Elevators.",
    button: "Send WhatsApp message",
  },
  {
    image: "varah-story",
    alt: "Varah Healthcare story ad with a See details button",
    client: "Varah Healthcare",
    handle: "Varah healthcare",
    format: "story",
  },
  {
    image: "varah-nutrition",
    alt: "VarahVet ad: Nutrition that delivers results",
    client: "Varah Healthcare",
    handle: "Varah healthcare",
    format: "facebook",
    text: "Maximize Livestock Health & Your Farm Profits!",
    title: "Connect with Varah vet",
    button: "Get quote",
    reactions: 633,
    comments: 9,
  },
  {
    image: "alfa-story",
    alt: "Alfa Elevators story ad with a Chat on WhatsApp button",
    client: "Alfa Elevators",
    handle: "alfa.elevators",
    format: "story",
  },
];

/** From Meta Ads Manager. `total` also counts creatives that are not listed. */
export const SALES = {
  client: "Rikaya Care",
  total: 97482,
  creatives: [
    { name: "Colour Beyond Ordinary", value: 79106 },
    { name: "Natural Hair Colour Kit", value: 4992 },
    { name: "Not all hair colours", value: 4795 },
    { name: "Festival Sale", value: 2597 },
  ],
};

/** Two more results from Meta Ads Manager. */
export const CAMPAIGNS = [
  { figure: "5,892", label: "landing page views", detail: "At ₹0.37 for each view" },
  {
    figure: "3.09",
    label: "return on ad spend",
    detail: "₹26,929.56 in purchase value, from 2 website purchases",
  },
];
