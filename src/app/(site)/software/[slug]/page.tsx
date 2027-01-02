import type { Metadata } from "next";
import { StartProject } from "@/components/StartProject";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { BreadcrumbSchema, FaqSchema, ServiceSchema } from "@/components/JsonLd";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { Mockup } from "@/components/software/Mockup";
import { SoftwareCards } from "@/components/software/SoftwareCards";
import { buildMetadata } from "@/lib/pages";
import { SOFTWARE, softwareHref } from "@/lib/software";
import styles from "../software.module.css";

type Props = { params: Promise<{ slug: string }> };

const STEPS = [
  { icon: "fa-solid fa-comments", title: "Understand", text: "We listen to how you work today." },
  { icon: "fa-solid fa-pen-ruler", title: "Design", text: "You see the screens before we build." },
  { icon: "fa-solid fa-code", title: "Build", text: "We develop, connect and test it." },
  { icon: "fa-solid fa-rocket", title: "Launch", text: "Your team is trained and supported." },
];

export const dynamicParams = false;

export const generateStaticParams = () => SOFTWARE.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return SOFTWARE.find((item) => item.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await find(params);
  if (!item) return {};
  const title = `${item.label} for Your Business | Promopact Marketing`;
  return buildMetadata(softwareHref(item.slug), title, item.intro);
}

/** Highlights the last two words of a title that comes from the software list. */
function highlightEnd(title: string) {
  const words = title.split(" ");
  return (
    <>
      {words.slice(0, -2).join(" ")} <Accent>{words.slice(-2).join(" ")}</Accent>
    </>
  );
}

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export default async function SoftwareDetailPage({ params }: Props) {
  const item = await find(params);
  if (!item) notFound();

  return (
    <main
      key={item.slug}
      className={styles.page}
      style={{ "--a": item.colors[0], "--b": item.colors[1] } as CSSProperties}
    >
      <BreadcrumbSchema
        trail={[
          { name: "Software", path: "/software" },
          { name: item.label, path: softwareHref(item.slug) },
        ]}
      />
      <ServiceSchema
        name={item.label}
        path={softwareHref(item.slug)}
        description={item.intro}
      />
      <FaqSchema faqs={item.faqs} />
      <section className={styles.hero}>
        <div className={styles.glow}></div>
        <div className={styles.heroGrid}>
          <div data-reveal="left">
            <span className={styles.eyebrow}>
              <i className={item.icon} aria-hidden="true"></i> {item.label}
            </span>
            <h1>
              {item.title[0]} <span>{item.title[1]}</span>
            </h1>
            <p>{item.intro}</p>
            <div className={styles.actions}>
              <StartProject className={styles.primary}>
                Get a Free Demo
              </StartProject>
              <a href="#features" className={styles.secondary}>
                See Features
              </a>
            </div>
            <ul className={styles.chips}>
              {item.chips.map((chip) => (
                <li key={chip}>
                  <i className="fa-solid fa-check" aria-hidden="true"></i> {chip}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.stage} data-reveal="right">
            <Mockup slug={item.slug} />
          </div>
        </div>
      </section>

      <section className={styles.section} id="features">
        <div className={styles.heading} data-reveal>
          <span className={styles.eyebrow}>Features</span>
          <SectionTitle>{highlightEnd(item.tagline)}</SectionTitle>
        </div>
        <div className={styles.cards}>
          {item.features.map((feature, i) => (
            <div
              key={feature.title}
              className={styles.feature}
              data-reveal
              style={delay((i % 3) * 0.1)}
            >
              <span className={styles.icon}>
                <i className={feature.icon} aria-hidden="true"></i>
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.stories}>
        {item.stories.map((story) => (
          <div key={story.title} className={styles.story}>
            <div className={styles.photo} data-reveal="left">
              <img src={story.image} alt={story.alt} title={story.alt} loading="lazy" width={1200} height={800} />
            </div>
            <div data-reveal="right">
              <SectionTitle>{highlightEnd(story.title)}</SectionTitle>
              <p>{story.text}</p>
              <ul>
                {story.points.map((point) => (
                  <li key={point}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i> {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section className={styles.video}>
        <div
          className={styles.videoMedia}
          style={{ filter: `hue-rotate(${item.video.hue}deg)` }}
          aria-hidden="true"
        >
          <BackgroundVideo src={item.video.src} />
        </div>
        <div className={styles.videoText} data-reveal>
          <SectionTitle dark>{highlightEnd(item.video.title)}</SectionTitle>
          <p>{item.video.text}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.heading} data-reveal>
          <span className={styles.eyebrow}>How It Works</span>
          <SectionTitle>
            From First Call to <Accent>Go-Live</Accent>
          </SectionTitle>
        </div>
        <ol className={styles.steps} data-reveal>
          {STEPS.map((step, i) => (
            <li key={step.title} style={delay(0.2 + i * 0.25)}>
              <span className={styles.stepIcon}>
                <i className={step.icon} aria-hidden="true"></i>
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.audience}>
        <div className={styles.heading} data-reveal>
          <span className={styles.eyebrow}>Made For</span>
          <SectionTitle>
            A Good Fit for <Accent>Your Industry</Accent>
          </SectionTitle>
        </div>
        <ul>
          {item.audience.map((group, i) => (
            <li key={group.label} data-reveal style={delay(i * 0.07)}>
              <i className={group.icon} aria-hidden="true"></i>
              {group.label}
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.section} ${styles.faq}`}>
        <div className={styles.heading} data-reveal>
          <span className={styles.eyebrow}>FAQ</span>
          <SectionTitle>
            Questions, <Accent>Answered</Accent>
          </SectionTitle>
        </div>
        {item.faqs.map((faq) => (
          <details key={faq.q} name="software-faq" data-reveal>
            <summary>
              {faq.q}
              <i className="fa-solid fa-plus" aria-hidden="true"></i>
            </summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      <section className={styles.cta} data-reveal>
        <SectionTitle dark>
            Ready to see it with <Accent>your own data?</Accent>
          </SectionTitle>
        <p>Tell us what you need and we will show you how {item.label} can work for you.</p>
        <StartProject className={styles.ctaButton}>
          Talk to Our Team
        </StartProject>
      </section>

      <section className={styles.section}>
        <div className={styles.heading} data-reveal>
          <span className={styles.eyebrow}>Explore More</span>
          <SectionTitle>
            Works Even <Accent>Better Together</Accent>
          </SectionTitle>
        </div>
        <SoftwareCards items={SOFTWARE.filter((other) => other !== item).slice(0, 3)} />
      </section>

      <RevealOnScroll selector="[data-reveal]" activeClasses={["is-in"]} />
    </main>
  );
}
