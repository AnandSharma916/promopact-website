"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StartProject } from "@/components/StartProject";
import { useEffect, useRef } from "react";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { PAGE_ONE_SEARCHES, TRAFFIC } from "@/lib/seo";
import styles from "./SearchDive.module.css";

const { search, client } = PAGE_ONE_SEARCHES[0];
const report = TRAFFIC.find(({ name }) => name === client)!;

const STEPS = ["Search", "Found", "Visit", "Grow"];
/** Client websites that fly in around the closing message. */
const SITES = ["x-guard", "rupika", "light-hut", "kinny", "asva", "jyoti"];

/** Grey stand-in for another website's search result. */
function OtherResult() {
  return (
    <div className={styles.other}>
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}

/**
 * A client's keyword is typed on a laptop (or phone), then scrolling moves the camera in:
 * through the screen, the search result, their website and their traffic report.
 *
 * The stage is held by `position: sticky` rather than a ScrollTrigger pin, so it cannot
 * shift the pinned sections further down the page. With reduced motion it is a plain section.
 */
export function SearchDive() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        laptop: "(min-aspect-ratio: 1/1)",
      },
      ({ conditions }) => {
        if (!conditions!.motion) return;
        const part = (name: string) => `.${styles[name]}`;
        const steps = gsap.utils.toArray<HTMLElement>(`${part("steps")} li`);
        const stage = root.current!.querySelector<HTMLElement>(part("stage"))!;

        const isLaptop = Boolean(conditions!.laptop);
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          ...(isLaptop
            ? {
                scrollTrigger: {
                  trigger: root.current,
                  start: "top top",
                  end: "bottom bottom",
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              }
            : {
                repeat: -1,
                repeatDelay: 1.5,
                paused: true,
              }),
        });

        if (!isLaptop) {
          ScrollTrigger.create({
            trigger: root.current,
            start: "top 75%",
            end: "bottom 25%",
            onEnter: () => timeline.play(),
            onEnterBack: () => timeline.play(),
            onLeave: () => timeline.pause(),
            onLeaveBack: () => timeline.pause(),
          });
        }
        /** Moves through `from` while `to` grows out of its centre until it fills the stage. */
        const dive = (from: string, to: string, at: number) =>
          timeline
            .to(part(from), { scale: 4.5, duration: 1.3, ease: "power2.in" }, at)
            .fromTo(
              part(to),
              { scale: 0.16, borderRadius: 90 },
              { scale: 1, borderRadius: 0, duration: 1.3, ease: "power2.in" },
              at,
            )
            .fromTo(part(to), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, at)
            .set(part(from), { autoAlpha: 0 }, at + 1.3);
        /** Both ends are spelled out: a refresh would otherwise record the hidden state as the end. */
        const appear = (targets: string, from: gsap.TweenVars, to: gsap.TweenVars, at: number) =>
          timeline.fromTo(
            targets,
            { opacity: 0, ...from },
            { opacity: 1, y: 0, scale: 1, duration: 0.45, ...to },
            at,
          );
        const reach = (step: number, at: number) =>
          timeline.to(steps[step], { "--fill": 1, duration: 0.3 }, at);

        // The screen is drawn at full size and starts small, so its text stays sharp.
        timeline
          .fromTo(
            part("device"),
            { scale: conditions!.laptop ? 0.54 : 0.6, y: () => stage.offsetHeight * 0.11 },
            { scale: 1, y: 0, borderRadius: 0, duration: 1.3, ease: "power2.inOut" },
            1.7,
          )
          .to(part("intro"), { autoAlpha: 0, y: -60, duration: 0.6 }, 1.7)
          .fromTo(
            part("typed"),
            { width: "0%" },
            { width: "100%", duration: 1, ease: `steps(${search.length})` },
            0,
          );
        appear(part("other"), { y: 40 }, { stagger: 0.1 }, 1);
        appear(part("found"), { scale: 0.8 }, { ease: "back.out(1.8)" }, 1.1);
        reach(0, 0.8);
        reach(1, 1.4);

        dive("device", "site", 3.3);
        reach(2, 4.3);

        dive("site", "growth", 5.1);
        appear(
          `${part("stats")} > *`,
          { y: 70, scale: 0.7 },
          { stagger: 0.15, ease: "back.out(1.6)" },
          6.1,
        );
        reach(3, 6.4);

        dive("growth", "finale", 7.7);
        appear(part("work"), { scale: 0 }, { duration: 0.8, stagger: 0.07, ease: "power2.out" }, 8.6);
        appear(`${part("message")} > *`, { y: 40 }, { stagger: 0.12 }, 8.7);
        timeline
          .to(part("steps"), { autoAlpha: 0, duration: 0.3 }, 8.5)
          .to({}, { duration: 0.6 }, 10);
      },
    );
    return () => media.revert();
  }, []);

  return (
    <section ref={root} className={styles.track} aria-label="How one search becomes a customer">
      <div className={styles.stage}>
        <div className={styles.rings} aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className={styles.intro}>
          <SectionTitle dark>
            One search. <Accent>Follow it inside.</Accent>
          </SectionTitle>
          <p>Scroll to see how our client {client} gets found on Google.</p>
        </div>

        <div className={styles.device}>
          <div className={styles.base} aria-hidden="true"></div>
          <div
            className={styles.screen}
            role="img"
            aria-label={`A Google search for “${search}” finds ${client} on page 1.`}
          >
            <div className={styles.google}>
              {[..."Google"].map((letter, i) => (
                <span key={i}>{letter}</span>
              ))}
            </div>
            <div className={styles.bar}>
              {/* The hidden copy gives the typed text its full width. */}
              <span className={styles.query}>
                <span className={styles.ghost}>{search}</span>
                <span className={styles.typed}>{search}</span>
              </span>
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            {/* We know the page, not the position, so the client is not shown as the first result. */}
            <div className={styles.above}>
              <OtherResult />
            </div>
            <div className={styles.found}>
              <img src="/img/clients/mediplus.webp" alt={`${client} logo`} title={client} loading="lazy" />
              <div>
                <span className={styles.url}>mediplusindialtd.com</span>
                <strong>{client}</strong>
                <span>I.V. cannulas, blood collection and healthcare products.</span>
              </div>
            </div>
            <div className={styles.below}>
              <OtherResult />
              <OtherResult />
            </div>
          </div>
        </div>

        <picture className={`${styles.layer} ${styles.site}`}>
          <source media="(max-aspect-ratio: 1/1)" srcSet="/img/scroll/mediplus-mobile.webp" />
          <img src="/img/scroll/mediplus-desktop.webp" alt={`${client} website`} title={`${client} website`} loading="lazy" />
        </picture>

        <div className={`${styles.layer} ${styles.growth}`}>
          <picture>
            <source media="(max-aspect-ratio: 1/1)" srcSet="/img/seo/mediplus-mobile.webp" />
            <img
              src="/img/seo/mediplus.webp"
              alt={`Google Analytics report for ${client}`}
              title={`Google Analytics report for ${client}`}
              loading="lazy"
            />
          </picture>
          <div className={styles.stats}>
            <div>
              <strong>Page 1</strong>
              <span>on Google for this search</span>
            </div>
            <div>
              <strong>{report.organic}</strong>
              <span>visits from organic search</span>
            </div>
            <div>
              <strong>{report.users}</strong>
              <span>active users</span>
            </div>
            <p>
              Illustration of a real result. Keyword tracking, December 2026. Google Analytics, {report.period}.
            </p>
          </div>
        </div>

        <div className={`${styles.layer} ${styles.finale}`}>
          {SITES.map((site) => {
            const label = `${site.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} website`;
            return (
              <img
                key={site}
                className={styles.work}
                src={`/img/hero/site-${site}.webp`}
                alt={label}
                title={label}
                loading="lazy"
              />
            );
          })}
          <div className={styles.message}>
            <SectionTitle dark size="large">
              Now picture <Accent>your brand here</Accent>
            </SectionTitle>
            <p>Tell us what your customers search for. We will help them find you.</p>
            <StartProject>Start a project</StartProject>
          </div>
        </div>

        <ol className={styles.steps} aria-hidden="true">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
