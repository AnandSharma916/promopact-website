import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./ClientLogos.module.css";

type Client = { file: string; name: string; dark?: boolean };

/**
 * One array per slider row; neighbouring rows move in opposite directions.
 * Logo files live in public/img/clients. `dark` is for logos with white lettering.
 */
const ROWS: Client[][] = [
  [
    { file: "asva", name: "ASVA India" },
    { file: "autologic", name: "Autologic Industries" },
    { file: "green-vidyut", name: "Green Vidyut" },
    { file: "quintessence-atelier", name: "Quintessence Atelier" },
    { file: "aaryafun", name: "AaryaFun", dark: true },
    { file: "edzio", name: "Edzio Global" },
    { file: "s-esco", name: "S-Esco Switch Gears" },
    { file: "open-minds", name: "Open Minds Careers" },
    { file: "corel-cables", name: "Corel Cables" },
    { file: "sn-partners", name: "SN Partners" },
    { file: "jyoti-equipment", name: "Jyoti Equipments" },
    { file: "mediplus", name: "Mediplus India" },
    { file: "nitpol", name: "Nitpol Polymer Compounds" },
    { file: "light-hut", name: "Light-Hut Decorative Solutions" },
    { file: "ribco", name: "Ribco" },
    { file: "santosh-nursery", name: "Santosh Nursery" },
    { file: "hydotech", name: "Hydotech Hydraulics Enterprises" },
    { file: "ucon", name: "UCON Capacitor" },
    { file: "aeronox", name: "Aeronox" },
    { file: "startech-fibres", name: "Startech Fibres" },
  ],
  [
    { file: "eurocon", name: "Eurocon Systems" },
    { file: "fan-air", name: "Fan Air India" },
    { file: "trehan", name: "Trehan Properties" },
    { file: "janson-exports", name: "Janson Exports" },
    { file: "turbotech", name: "Turbotech Chemical" },
    { file: "sb-machinery", name: "SB Machinery" },
    { file: "ananya-surgical", name: "Anamika Engineering" },
    { file: "barcodes-world", name: "Barcodes World" },
    { file: "dream-play", name: "Dream Play Enterprises" },
    { file: "gaurav-electromech", name: "Gaurav Electromech", dark: true },
    { file: "kee-diagnostics", name: "Kee Diagnostics" },
    { file: "tech-pro", name: "Tech Pro Engineering" },
    { file: "mittal-polyfill", name: "Mittal Polyfill" },
    { file: "jb-microscope", name: "JB Microscope" },
    { file: "x-guard", name: "X-Guard PPFilm" },
    { file: "shiv-enterprises", name: "Shiv Enterprises", dark: true },
    { file: "vartitva-health", name: "Vartitva Health" },
    { file: "sp-roofing", name: "SP Roofing Systems" },
    { file: "swastik-tapes", name: "Swastik Adhesive Tapes" },
    { file: "nk-enterprises", name: "NK Enterprises" },
  ],
  [
    { file: "aiph", name: "A India Print House" },
    { file: "airatom", name: "Airatom Smart Solutions" },
    { file: "ganpati-fastners", name: "Ganpati Fastners" },
    { file: "kinny", name: "Kinny" },
    { file: "new-hindustan-tubes", name: "New Hindustan Tubes", dark: true },
    { file: "lakshmi-rubber", name: "Lakshmi Rubber Industries" },
    { file: "bionext", name: "BioNext Formulation" },
    { file: "roadeez", name: "Roadeez" },
    { file: "taj-machines", name: "Taj Polishing Machines" },
    { file: "marintech", name: "Marintech Hydraulic" },
    { file: "raw", name: "RAW Two Wheeler" },
    { file: "atal-hose", name: "Atal Hose", dark: true },
    { file: "super-tech", name: "Super Tech Surgical" },
    { file: "sk-tubewell", name: "SK Tubewell" },
    { file: "ms-industrie", name: "MS Industrie" },
    { file: "indian-hydraulics", name: "Indian Hydraulics" },
    { file: "hybrid-packaging", name: "Hybrid Packaging" },
    { file: "shree-krishna", name: "Shree Krishna Engineers" },
    { file: "jmd-industries", name: "J.M.D. Industries" },
    { file: "high-core", name: "High Core Academic Service" },
  ],
];

/** "Trusted clients" section: logo sliders, each rendered twice for a seamless loop. */
export function ClientLogos() {
  return (
    <section className={`${styles.section} arch-gsap-reveal`} aria-labelledby="clients-title">
      <div className={styles.heading}>
        <span className="arch-tagline">Our Trusted Clients</span>
        <SectionTitle id="clients-title">
          Brands That <Accent>Trust Us</Accent>
        </SectionTitle>
      </div>
      {ROWS.map((clients) => (
        <div key={clients[0].file} className={styles.slider}>
          <div className={styles.track}>
            {[false, true].map((copy) => (
              <ul key={String(copy)} className={styles.group} aria-hidden={copy}>
                {clients.map(({ file, name, dark }) => (
                  <li key={file} className={dark ? `${styles.card} ${styles.dark}` : styles.card}>
                    <img
                      loading="lazy"
                      src={`/img/clients/${file}.webp`}
                      alt={`${name} logo`}
                      title={name}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
