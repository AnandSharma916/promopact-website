import { Accent, SectionTitle } from "@/components/SectionTitle";
import styles from "./ShootShowcase.module.css";

type PhotoProps = { file: string; alt: string; width: number; height: number };

/** Pictures come from the company profile PDF, which holds them at about 400px wide. */
function Photo({ file, alt, ...rest }: PhotoProps) {
  return <img src={`/img/photoshoot/${file}.webp`} alt={alt} title={alt} loading="lazy" {...rest} />;
}

/** Product photography, laid out like the "Product Photoshoot" page of the company profile. */
export function PhotoshootShowcase() {
  return (
    <section className={styles.shoot} id="photoshoot">
      <div className={styles.shootInner}>
        <div className={styles.lead}>
          <SectionTitle dark size="large">
            Product <Accent>Photoshoot</Accent>
          </SectionTitle>
          <p>
            We create high-quality, professional product photography that showcases your brand,
            highlights every detail, and helps your products stand out in today&apos;s competitive
            market.
          </p>
        </div>
        <div className={`${styles.column} ${styles.low}`}>
          <Photo file="jars" alt="Labelled glass jars with copper lids on a dark reflective table" width={410} height={273} />
          <Photo file="lip-butter" alt="Four lip butter tubs in mango, honey almond, apricot and saffron" width={410} height={273} />
        </div>
        <div className={styles.column}>
          <Photo file="studio" alt="Studio table with lights and a camera set up for a product shoot" width={383} height={574} />
          <Photo file="bottles" alt="White cosmetic bottles balanced on stones" width={410} height={273} />
        </div>
        <div className={styles.column}>
          <Photo file="bottles-set" alt="Set of white skincare bottles on a beige background" width={411} height={274} />
          <Photo file="sunscreen" alt="Two Trust SPF 50 sunscreen tubes on a woven mat" width={383} height={574} />
        </div>
      </div>
    </section>
  );
}

/** Packaging for FES Cafe & Desserts. */
export function FesShowcase() {
  return (
    <section className={styles.fes} id="fes">
      <div className={styles.fesInner}>
        <div className={styles.fesHeading}>
          <SectionTitle dark>
            FES <Accent>Cafe &amp; Desserts</Accent>
          </SectionTitle>
          <p>Tubs, cups, dessert boxes and carriers, all in one blue and yellow look.</p>
        </div>
        <div className={styles.fesGrid}>
          <Photo file="fes-tub" alt="FES ice cream tub with a waffle and sprinkles" width={646} height={843} />
          <Photo file="fes-box" alt="FES dessert box filled with brownies" width={402} height={305} />
          <Photo file="fes-cups" alt="Stack of FES cups and dessert boxes" width={475} height={292} />
          <Photo file="fes-cafe" alt="FES cafe shopfront with blue awnings" width={476} height={482} />
          <Photo file="fes-carrier" alt="FES carrier holding two cups" width={433} height={542} />
        </div>
      </div>
    </section>
  );
}
