import Link from "next/link";
import { StartProject } from "@/components/StartProject";
import { CatalogViewer } from "@/components/CatalogViewer";
import { PageSchema } from "@/components/JsonLd";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { CATALOG_PDF, PRODUCT_PACKS, PRODUCT_SCENES } from "@/lib/catalog";
import { pageMetadata } from "@/lib/pages";
import styles from "./catalog.module.css";

export const metadata = pageMetadata("/catalog");

export default function CatalogPage() {
  return (
    <main className={styles.page}>
      <PageSchema path="/catalog" />

      <section className={styles.top}>
        <div className={styles.intro}>
          <SectionTitle as="h1" size="large">
            Our work, in one <Accent>catalog</Accent>
          </SectionTitle>
          <div>
            <p>
              Websites, social media, logos, packaging and product shoots we have made for our
              clients. Swipe through it here, or keep a copy.
            </p>
            <a href={CATALOG_PDF} download className={styles.primary}>
              <i className="fa-solid fa-download" aria-hidden="true"></i> Download PDF (4 MB)
            </a>
          </div>
        </div>
        <CatalogViewer />
      </section>

      <section className={styles.shoot}>
        <div className={styles.intro}>
          <SectionTitle>
            Product shoot: <Accent>Rikaya</Accent>
          </SectionTitle>
          <div>
            <p>
              One hair colour range, two kinds of pictures: styled scenes for ads and social media,
              and clean white-background shots for the online store.
            </p>
            <Link href="/product-shoot" className={styles.link}>
              About our product shoots <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
        <div className={styles.scenes}>
          {PRODUCT_SCENES.map(({ src, alt }) => (
            <img key={src} src={src} alt={alt} title={alt} width={1000} height={1000} loading="lazy" />
          ))}
        </div>
        <ul className={styles.packs}>
          {PRODUCT_PACKS.map(({ src, alt }) => (
            <li key={src}>
              <img src={src} alt={alt} title={alt} width={1000} height={1000} loading="lazy" />
              {alt}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.cta}>
        <SectionTitle dark>
          Want your brand on the <Accent>next page?</Accent>
        </SectionTitle>
        <p>Tell us what you need and our team will suggest the right plan.</p>
        <div>
          <StartProject className={styles.primary}>
            Contact Us
          </StartProject>
          <a href="https://wa.me/919211990110" target="_blank" rel="noopener" className={styles.ghost}>
            <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
