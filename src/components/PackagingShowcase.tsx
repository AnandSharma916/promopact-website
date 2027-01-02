import { BackgroundVideo } from "@/components/BackgroundVideo";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./PackagingShowcase.module.css";

const DIR = "/img/packaging";

const PACKS = [
  { file: "tube-natural-black", type: "Tube", shade: "Natural Black", color: "#1f1d1c" },
  { file: "tube-dark-brown", type: "Tube", shade: "Dark Brown", color: "#3b2519" },
  { file: "tube-medium-brown", type: "Tube", shade: "Medium Brown", color: "#5a3524" },
  { file: "box-natural-black", type: "Box", shade: "Natural Black", color: "#1f1d1c" },
  { file: "box-dark-brown", type: "Box", shade: "Dark Brown", color: "#3b2519" },
  { file: "box-medium-brown", type: "Box", shade: "Medium Brown", color: "#5a3524" },
];

/** Packaging work for Rikaya: a looping video, the idea behind it and every pack. */
export function PackagingShowcase() {
  return (
    <section className={styles.section} id="packaging">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <SectionTitle>
            Packaging <Accent>We&apos;ve Designed</Accent>
          </SectionTitle>
        </div>
        <div className={styles.feature}>
          <div className={styles.video}>
            <BackgroundVideo src={`${DIR}/rikaya.mp4`} poster={`${DIR}/rikaya-poster.webp`} />
          </div>
          <div className={styles.info}>
            <span>Natural Hair Colour</span>
            <h3>Rikaya</h3>
            <p>
              Deep green, gold lettering and botanical artwork give a plant-based hair colour a
              premium look. One layout runs across the tube and the box, and the band at the bottom
              changes colour with the shade.
            </p>
            <a href="https://rikayacare.com/" target="_blank" rel="noopener">
              See it on rikayacare.com
            </a>
          </div>
        </div>
        <ul className={styles.packs}>
          {PACKS.map((pack) => (
            <li key={pack.file}>
              <div className={styles.photo}>
                <img
                  src={`${DIR}/rikaya-${pack.file}.webp`}
                  alt={`Rikaya hair colour ${pack.type.toLowerCase()} in ${pack.shade}`}
                  title={`Rikaya ${pack.type} - ${pack.shade}`}
                  width={600}
                  height={900}
                  loading="lazy"
                />
              </div>
              <strong>{pack.type}</strong>
              <small>
                <i style={{ background: pack.color }}></i> {pack.shade}
              </small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
