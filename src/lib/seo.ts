/**
 * SEO results, from the team's keyword ranking sheet and clients' Google Analytics reports.
 * The sheet records the Google results page a keyword is on, not its position:
 * "page 1" is not the same as ranking first.
 */

export type RankingResult = {
  name: string;
  /** Keywords being tracked. */
  tracked: number;
  /** Keywords on page 1 at the first check, in August or September 2026. */
  before: number;
  /** Keywords on page 1 at the latest check, in December 2026. */
  after: number;
};

export const RANKINGS: RankingResult[] = [
  { name: "KEI Heaters", tracked: 810, before: 0, after: 545 },
  { name: "Atal Hose", tracked: 693, before: 84, after: 534 },
  { name: "APL Print Pack", tracked: 600, before: 172, after: 433 },
  { name: "Anamika Engineering", tracked: 432, before: 78, after: 334 },
  { name: "AIPH Playing Cards", tracked: 400, before: 32, after: 332 },
  { name: "SB Machinery", tracked: 297, before: 0, after: 284 },
  { name: "Fan Air India", tracked: 300, before: 140, after: 270 },
  { name: "X-Guard PPFilm", tracked: 200, before: 10, after: 141 },
];

/** Keywords on page 1 at the December 2026 check. */
export const PAGE_ONE_SEARCHES = [
  { search: "IV cannula in Brazil", client: "Mediplus India" },
  { search: "Headlights manufacturer in Sri Lanka", client: "Kinny" },
  { search: "Tube axial fans manufacturer in Delhi", client: "Fan Air India" },
  { search: "Masking tape supplier in Kanpur", client: "APL Print Pack" },
  { search: "Clicker machine manufacturer in Delhi", client: "SB Machinery" },
  { search: "Hose cutting machine exporters in Noida", client: "Atal Hose" },
];

/** Google Analytics report snapshots; the pictures are cropped from the reports. */
export const TRAFFIC = [
  {
    file: "mediplus",
    name: "Mediplus India",
    industry: "Medical devices",
    tint: "#1d4ed8",
    period: "13 October 2025 to 22 December 2026",
    organic: "20K",
    users: "31K",
  },
  {
    file: "fanair",
    name: "Fan Air India",
    industry: "Industrial fans",
    tint: "#0f9d8a",
    period: "7 February 2025 to 22 December 2026",
    organic: "8K",
    users: "12K",
  },
];
