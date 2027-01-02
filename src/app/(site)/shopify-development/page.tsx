import { PunchLine } from "@/components/PunchLine";
import { StartProject } from "@/components/StartProject";
import { FaqSchema, PageSchema } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/pages";
import type { CSSProperties } from "react";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ScrollingShot } from "@/components/ScrollingShot";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import {
  SHOPIFY_FAQS,
  SHOPIFY_SERVICES,
  SHOPIFY_STEPS,
  SHOPIFY_STORES,
  type ShopifyStore,
} from "@/lib/shopify";
import base from "../software/software.module.css";
import styles from "./shopify.module.css";

export const metadata = pageMetadata("/shopify-development");

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

function StorePreview({ store, lazy }: { store: ShopifyStore; lazy?: boolean }) {
  const loading = lazy ? "lazy" : undefined;
  return (
    <div className={styles.devices}>
      <div className={styles.browser}>
        <div className={styles.bar}>
          <i></i>
          <i></i>
          <i></i>
          <span>{new URL(store.url).hostname}</span>
        </div>
        <div className={styles.desktopScreen}>
          <ScrollingShot
            src={store.desktop}
            alt={`${store.name} homepage on a computer`}
            seconds={26}
            loading={loading}
          />
        </div>
      </div>
      <div className={styles.phone}>
        <div className={styles.phoneScreen}>
          <ScrollingShot
            src={store.mobile}
            alt={`${store.name} homepage on a phone`}
            seconds={22}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}

export default function ShopifyDevelopmentPage() {
  return (
    <main className={base.page} style={{ "--a": "#5e8e3e", "--b": "#0f766e" } as CSSProperties}>
      <PageSchema path="/shopify-development" />
      <FaqSchema faqs={SHOPIFY_FAQS} />
      <section className={base.hero}>
        <div className={base.glow}></div>
        <div className={base.heroGrid}>
          <div data-reveal="left">
            <span className={base.eyebrow}>
              <i className="fa-brands fa-shopify" aria-hidden="true"></i> Shopify Development
            </span>
            <h1>
              Shopify Stores <span>Ready to Sell</span>
            </h1>
            <p>
              We design, build and look after Shopify stores, from the first product upload to
              payments, shipping and the ads that bring customers in.
            </p>
            <div className={base.actions}>
              <StartProject className={base.primary}>
                Start Your Store
              </StartProject>
              <a href="#work" className={base.secondary}>
                See Our Work
              </a>
            </div>
          </div>
          <div className={base.stage} data-reveal="right">
            <div className={styles.duo}>
              {SHOPIFY_STORES.map((store) => (
                <StorePreview key={store.url} store={store} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={base.section}>
        <div className={base.heading} data-reveal>
          <span className={base.eyebrow}>What We Do</span>
          <SectionTitle>
            Everything Your <Accent>Shopify Store Needs</Accent>
          </SectionTitle>
        </div>
        <div className={base.cards}>
          {SHOPIFY_SERVICES.map((service, i) => (
            <div
              key={service.title}
              className={base.feature}
              data-reveal
              style={delay((i % 3) * 0.1)}
            >
              <span className={base.icon}>
                <i className={service.icon} aria-hidden="true"></i>
              </span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <PunchLine page="shopify" />
      <section className={styles.work} id="work">
        <div className={base.heading} data-reveal>
          <span className={base.eyebrow}>Our Shopify Work</span>
          <SectionTitle>
            See It <Accent>Live</Accent>
          </SectionTitle>
        </div>
        {SHOPIFY_STORES.map((store) => (
          <article key={store.url} className={styles.store}>
            <div className={styles.intro}>
              <div data-reveal="left">
                <StorePreview store={store} lazy />
              </div>
              <div data-reveal="right">
                <span className={styles.industry}>{store.industry}</span>
                <h3>{store.name}</h3>
                <p>{store.about}</p>
                <ul>
                  {store.highlights.map((highlight) => (
                    <li key={highlight}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true"></i> {highlight}
                    </li>
                  ))}
                </ul>
                <a href={store.url} target="_blank" rel="noopener" className={styles.visit}>
                  Visit {store.name}
                </a>
              </div>
            </div>
            <div className={styles.collections} data-reveal>
              {store.collections.map((collection) => (
                <a key={collection.href} href={collection.href} target="_blank" rel="noopener">
                  <img src={collection.image} alt={`${store.name} - ${collection.label}`} title={`${store.name} - ${collection.label}`} loading="lazy" />
                  {collection.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className={base.section}>
        <div className={base.heading} data-reveal>
          <span className={base.eyebrow}>How It Works</span>
          <SectionTitle>
            From Idea to <Accent>First Order</Accent>
          </SectionTitle>
        </div>
        <ol className={base.steps} data-reveal>
          {SHOPIFY_STEPS.map((step, i) => (
            <li key={step.title} style={delay(0.2 + i * 0.25)}>
              <span className={base.stepIcon}>
                <i className={step.icon} aria-hidden="true"></i>
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${base.section} ${base.faq}`} style={{ paddingTop: 0 }}>
        <div className={base.heading} data-reveal>
          <span className={base.eyebrow}>FAQ</span>
          <SectionTitle>
            Questions, <Accent>Answered</Accent>
          </SectionTitle>
        </div>
        {SHOPIFY_FAQS.map((faq) => (
          <details key={faq.q} name="shopify-faq" data-reveal>
            <summary>
              {faq.q}
              <i className="fa-solid fa-plus" aria-hidden="true"></i>
            </summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      <div style={{ paddingBottom: 100 }}>
        <section className={base.cta} data-reveal>
          <SectionTitle dark>
            Ready to open your <Accent>Shopify store?</Accent>
          </SectionTitle>
          <p>Tell us what you sell and we will suggest the right setup.</p>
          <StartProject className={base.ctaButton}>
            Talk to Our Team
          </StartProject>
        </section>
      </div>

      <RevealOnScroll selector="[data-reveal]" activeClasses={["is-in"]} />
    </main>
  );
}
