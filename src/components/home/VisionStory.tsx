import Link from "next/link";
import { StartProject } from "@/components/StartProject";
import { Fragment } from "react";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { SERVICES } from "@/lib/services";
import { VisionStage } from "./VisionStage";
import styles from "./VisionStory.module.css";

const HEADLINE = ["Every", "good", "business", "deserves", "to", "be", "found."];

/** Verified figures from lib/seo.ts, the agency catalogue (about-us), and lib/services.ts. */
const STATS = [
  { figure: 9000, suffix: "+", label: "keywords on page 1 of Google" },
  { figure: 47, suffix: "", label: "client websites ranked" },
  { figure: 300, suffix: "+", label: "clients served" },
  { figure: 600, suffix: "+", label: "projects delivered" },
  { figure: SERVICES.length, suffix: "", label: "services, one team" },
];

const STEPS = [
  {
    need: "Sab kuchh hai, bas website nahi?",
    answer: "Aa jao, bana denge.",
    href: "/website-development",
    link: "Website Development",
  },
  {
    need: "Page hai, par post nahi?",
    answer: "Aa jao, chala denge.",
    href: "/social-media",
    link: "Social Media",
  },
  {
    need: "Kaam achha, par Google par nahi?",
    answer: "Aa jao, dikha denge.",
    href: "/contact-us",
    link: "Get found on Google",
  },
];

/**
 * "Our Vision": three customer problems, each answered by what the globe in VisionStage does.
 * HomeEffects sets data-step and data-state while scrolling, and pins it on large screens.
 */
export function VisionStory() {
  return (
    <section className={styles.section} id="visionStory" data-step="0">
      <div className={styles.glow}></div>
      <div className={styles.head}>
        <SectionTitle size="small" dark>
          Our <Accent>Vision</Accent>
        </SectionTitle>
        <h3>
          {HEADLINE.map((word) => (
            <Fragment key={word}>
              <span className={word === "found." ? styles.target : undefined}>
                <span className={styles.word}>
                  <span data-vision-word>{word}</span>
                </span>
                {word === "found." && (
                  <svg className={styles.lens} viewBox="0 0 220 96" aria-hidden="true">
                    <path pathLength="1" d="M182 74 C140 93 52 91 20 67 C-8 43 30 10 100 6 C176 3 220 27 204 54 C200 62 192 69 182 74 L212 94" />
                  </svg>
                )}
              </span>{" "}
            </Fragment>
          ))}
        </h3>
      </div>
      <VisionStage />
      <ol className={styles.steps}>
        {STEPS.map(({ need, answer, href, link }, i) => (
          <li key={need} className={styles.step} data-state={i === 0 ? "on" : "next"}>
            <div className={styles.text}>
              <p className={styles.need}>{need}</p>
              <div className={styles.more}>
                <div>
                  <p className={styles.answer}>{answer}</p>
                  {href === "/contact-us" ? (
                    <StartProject service="/google-ai-modeling">
                      {link} <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </StartProject>
                  ) : (
                    <Link href={href}>
                      {link} <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.foot}>
        <ul aria-label="SEO results and agency highlights">
          {STATS.map(({ figure, suffix, label }) => (
            <li key={label}>
              <strong data-vision-figure={figure} data-suffix={suffix}>
                {figure.toLocaleString("en-US") + suffix}
              </strong>{" "}
              {label}
            </li>
          ))}
        </ul>
        <Link href="/about-us" className={styles.story}>
          Know our story <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </div>
    </section>
  );
}
