export type ClientCategory = "industrial" | "automotive" | "healthcare" | "retail";

/** Screenshots of the live website, several screens long, so the mockups can scroll through them. */
export type Screens = { desktop: string; tablet?: string; mobile: string };

export type ClientProject = {
  category: ClientCategory;
  /** Small label above the name. */
  industry: string;
  name: string;
  desc: string;
  /** Live website, opened in a new tab. */
  url?: string;
  /** Backdrop colour behind the devices. */
  tint: string;
} & (
  | { screens: Screens }
  /** For clients without website screenshots. `dark` is for logos with white lettering. */
  | { logo: string; dark?: boolean }
);

const site = (file: string): Screens => ({
  desktop: `/img/scroll/${file}-desktop.webp`,
  tablet: `/img/scroll/${file}-tablet.webp`,
  mobile: `/img/scroll/${file}-mobile.webp`,
});

/** Client websites shown on /website-development. */
export const WEBSITE_CLIENTS: ClientProject[] = [
  { category: "automotive", industry: "Auto Parts", name: "Autologic Industries", tint: "#dc2626", desc: "Clutch kits and precision parts for two and three wheelers.", url: "https://autologicindustries.com/", screens: site("autologic") },
  { category: "industrial", industry: "Industrial Fans", name: "Fan Air India", tint: "#d9261c", desc: "Centrifugal, axial and jet fans, scrubbers and ducts for industrial HVAC.", url: "https://fanair.in/", screens: site("fan-air") },
  { category: "industrial", industry: "Playing Cards", name: "A India Print House", tint: "#c02125", desc: "Custom playing cards, promotional decks and educational cards.", url: "https://www.aiphplayingcards.in/", screens: site("a-india-print-house") },
  { category: "industrial", industry: "Kitchen Equipment", name: "Jyoti Equipments", tint: "#b91c1c", desc: "Commercial kitchen equipment for hotels and restaurants.", url: "https://jyotiequipments.com/", screens: site("jyoti-equipment") },
  { category: "industrial", industry: "Kitchen Chimneys", name: "ASVA India", tint: "#1f6b63", desc: "Kitchen chimneys and vacuum cleaners, made for other brands too.", url: "https://www.asvaindia.co.in/", screens: site("asva") },
  { category: "industrial", industry: "Decorative Lighting", name: "Light-Hut", tint: "#dc2626", desc: "Chandeliers, pendants, wall lamps and outdoor lights.", url: "https://www.lighthutdecorative.in/", screens: site("light-hut") },
  { category: "healthcare", industry: "Diagnostics", name: "Kee Diagnostics", tint: "#0284c7", desc: "Biochemistry reagents, rapid test kits and OEM solutions.", url: "https://keediagnostics.com/", screens: site("kee-diagnostics") },
  { category: "industrial", industry: "Architectural Hardware", name: "Janson Exports", tint: "#a8623a", desc: "Glass hardware and fittings for modern spaces.", url: "https://jansonexports.com/", screens: site("janson-exports") },
  { category: "automotive", industry: "Motorcycle Parts", name: "Kinny", tint: "#4c3fa3", desc: "Two-wheeler spare parts, from headlights to mudguards.", url: "https://kinny.in/", screens: site("kinny") },
  { category: "industrial", industry: "Solar Energy", name: "Green Vidyut", tint: "#16a34a", desc: "Solar solutions for homes, businesses and industry.", url: "https://greenvidyut.com/", screens: site("green-vidyut") },
  { category: "industrial", industry: "Cables & Wires", name: "Corel Cables", tint: "#b91c1c", desc: "Submersible flat cables, house wires and safety wires.", url: "https://corelcables.com/", screens: site("corel-cables") },
  { category: "retail", industry: "Plants & Gardening", name: "Santosh Nursery", tint: "#15803d", desc: "Indoor and outdoor plants, pots and gardening supplies.", url: "https://santoshnursery.com/", screens: site("santosh-nursery") },
  { category: "healthcare", industry: "Hospital Equipment", name: "Anamika Engineering", tint: "#2f6f9f", desc: "ICU beds, scrub stations, trolleys and sterilizers.", url: "https://ananyasurgical.com/", screens: site("ananya-surgical") },
  { category: "industrial", industry: "Nonwoven Fabric", name: "Startech Fibres", tint: "#3b6fb5", desc: "PP spunbond and medical nonwoven fabrics.", url: "https://startechfibres.com/", screens: site("startech-fibres") },
  { category: "industrial", industry: "Machinery", name: "SB Machinery", tint: "#1d6fb8", desc: "Footwear and EVA sheet machinery.", url: "https://sbmachinery.in/", screens: site("sb-machinery") },
  { category: "automotive", industry: "Motorcycle Parts", name: "Roadeez", tint: "#64748b", desc: "Two-wheeler spare parts, made and exported from India.", url: "https://www.roadeez.in/en", screens: site("roadeez") },
  { category: "retail", industry: "Study Abroad", name: "Edzio Global", tint: "#1e3a8a", desc: "University selection, visas and loans for students going abroad.", url: "https://edzioglobal.com/", screens: site("edzio") },
  { category: "industrial", industry: "Dies & Moulds", name: "Ganpati Fastners", tint: "#0b57b0", desc: "Precision dies, carbide inserts and punch pins.", url: "https://ganpatifastners.com/", screens: site("ganpati-fastners") },
  { category: "industrial", industry: "Packaging", name: "Hybrid Packaging", tint: "#f59e0b", desc: "Corrugated boxes, mailer boxes and EPE foam packaging.", url: "https://hybridpackaging.in/", screens: site("hybrid-packaging") },
  { category: "industrial", industry: "HVAC Systems", name: "Eurocon Systems", tint: "#0e7490", desc: "Air handling units, fan coil units, air washers and scrubbers.", url: "https://www.eurocon.in/", screens: site("eurocon") },
  { category: "industrial", industry: "Footwear Chemicals", name: "Turbotech Chemical", tint: "#b91c1c", desc: "Pigments, coatings and compounds for PU, PVC and EVA footwear.", url: "https://www.turbotechchemical.com/", screens: site("turbotech") },
  { category: "industrial", industry: "Labels & Ribbons", name: "Barcodes World", tint: "#1d4ed8", desc: "Barcode labels, shipping labels, thermal ribbons and paper rolls.", url: "https://www.barcodesworld.com/", screens: site("barcodes-world") },
  { category: "industrial", industry: "Hydraulic Machines", name: "Atal Hose", tint: "#c2410c", desc: "Hose crimping, cutting, skiving and testing machines.", url: "https://www.hosecrimpingmachine.in/", screens: site("atal-hose") },
  { category: "automotive", industry: "Two-Wheeler Parts", name: "RAW Two Wheeler", tint: "#dc2626", desc: "Durable spare parts for two-wheelers.", url: "https://www.rawautoparts.in/en", screens: site("raw") },
  { category: "retail", industry: "Interior Design", name: "Quintessence Atelier", tint: "#8a6d4b", desc: "Interior and exterior design, with 3D visualisation.", url: "https://www.quintessenceatelier.in/", screens: site("quintessence-atelier") },
  { category: "retail", industry: "Law Firm", name: "SN Partners", tint: "#1e3a5f", desc: "Full-service law firm in New Delhi.", url: "https://www.snpartners.in/", screens: site("sn-partners") },
  { category: "retail", industry: "Career Counselling", name: "Open Minds Careers", tint: "#7c3aed", desc: "Personal career counselling, online and in person.", url: "https://www.openmindscareers.in/", screens: site("open-minds") },
  { category: "healthcare", industry: "Surgical Implants", name: "Vartitva Health", tint: "#d9971e", desc: "Trauma, joint, spine and arthroscopy implants.", url: "https://www.vartitvahealth.com/", screens: site("vartitva-health") },
];

/** Social media clients shown on /social-media. */
export const SOCIAL_CLIENTS: ClientProject[] = [
  { category: "retail", industry: "Natural Hair Colour", name: "Rikaya Care", tint: "#4d7c4f", desc: "Hair colour inspired by Ayurvedic and botanical ingredients.", url: "https://rikayacare.com/", screens: site("rikaya") },
  { category: "retail", industry: "Gold & Silver Jewellery", name: "Jain Abhushan Bhandar", tint: "#9f1239", desc: "The Delhi jeweller behind Rupika Store.", url: "https://rupikastore.com/", screens: site("rupika") },
  { category: "healthcare", industry: "Surgical Implants", name: "Vartitva Health", tint: "#d9971e", desc: "Trauma, joint, spine and arthroscopy implants.", url: "https://www.vartitvahealth.com/", screens: site("vartitva-health") },
  { category: "industrial", industry: "Microscopes", name: "JB Microscope", tint: "#1d4ed8", desc: "Digital and PCB inspection microscopes.", url: "https://jbmicroscope.com/", screens: site("jb-microscope") },
  { category: "automotive", industry: "Paint Protection Film", name: "X-Guard PPFilm", tint: "#e11d48", desc: "Paint protection film for vehicles.", url: "https://xguardppf.com/", screens: site("x-guard") },
  { category: "healthcare", industry: "Medical Devices", name: "Mediplus India", tint: "#14213d", desc: "I.V. cannulas, blood collection and healthcare products.", url: "https://www.mediplusindialtd.com/", screens: site("mediplus") },
  { category: "industrial", industry: "Decorative Lighting", name: "Light-Hut", tint: "#dc2626", desc: "Chandeliers, pendants, wall lamps and outdoor lights.", url: "https://www.lighthutdecorative.in/", screens: site("light-hut") },
  { category: "industrial", industry: "Switchgear", name: "S-Esco Switch Gears", tint: "#ea3a2f", desc: "MCBs, changeover switches, busbar chambers and panel accessories.", url: "https://www.s-escoelectricals.com/", screens: site("s-esco") },
];

/** The website of a client, by name. */
export const clientSite = (name: string): ClientProject =>
  [...WEBSITE_CLIENTS, ...SOCIAL_CLIENTS].find((client) => client.name === name)!;
