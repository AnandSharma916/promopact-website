"use client";

import { useLayoutEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onScreen } from "@/lib/onScreen";

const INTRO_WORDS = ["STRATEGY.", "EXECUTION.", "PROMOPACT."];

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;

/** Plays an animation from the start each time the element scrolls into view, from either side. */
const replay = (el: Element, animation: gsap.core.Animation) =>
  onScreen([el], () => animation.restart(), () => animation.pause(0));

/** Resolves once the document (first visit) or the page's images (client navigation) have loaded. */
function pageLoaded(signal: AbortSignal) {
  if (document.readyState !== "complete") {
    return new Promise<void>((resolve) =>
      window.addEventListener("load", () => resolve(), { once: true, signal }),
    );
  }
  const pending = [...document.images].filter((img) => !img.complete && img.loading !== "lazy");
  return Promise.all(
    pending.map(
      (img) =>
        new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true, signal });
          img.addEventListener("error", () => resolve(), { once: true, signal });
        }),
    ),
  ).then(() => {});
}

/** Types the intro words, then lifts the overlay while the hero assembles behind it. */
async function playIntro(ctx: gsap.Context, signal: AbortSignal) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $(".intro-overlay").style.display = "none";
    return;
  }
  const typing = $(".typing-text");
  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  for (const word of INTRO_WORDS) {
    for (let i = 0; i <= word.length; i++) {
      if (signal.aborted) return;
      typing.textContent = word.slice(0, i);
      await wait(32);
    }
    await wait(240);
  }
  if (signal.aborted) return;

  ctx.add(() => {
    gsap
      .timeline({ defaults: { ease: "power4.out" } })
      .to(".intro-overlay", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 0)
      .set(".intro-overlay", { display: "none" });
    const hero = gsap
      .timeline({ delay: 0.45, defaults: { ease: "power4.out" } })
      .from(".hx-rise", { yPercent: 115, duration: 1.1, stagger: 0.12 }, 0)
      .from(".hx-fade", { y: 28, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.35)
      .from(".hx-service", { y: 24, opacity: 0, duration: 0.8, stagger: 0.04, clearProps: "transform,opacity" }, 0.45);
    // The hero assembles again whenever the visitor comes back up to it.
    let left = false;
    const stop = onScreen(
      [$(".hx")],
      () => left && hero.restart(),
      () => {
        left = true;
        hero.pause(0);
      },
    );
    signal.addEventListener("abort", stop);
  });
}

/** The innovation image drifts with the pointer. */
function imageParallax(ctx: gsap.Context, signal: AbortSignal) {
  window.addEventListener(
    "mousemove",
    (e) => {
      ctx.add(() => {
        gsap.to("#revealImage", {
          x: (e.clientX / window.innerWidth - 0.5) * 15,
          y: (e.clientY / window.innerHeight - 0.5) * 15,
          duration: 1.5,
          ease: "power2.out",
        });
      });
    },
    { signal },
  );
}

/** Two opposing text marquees that always move at the same slow speed. */
function marquees(signal: AbortSignal) {
  const loop = { duration: 25, ease: "none", repeat: -1 };
  const tweens = [
    gsap.to(".rtl-content", { x: "-50%", ...loop }),
    gsap.fromTo(".ltr-content", { x: "-50%" }, { x: "0%", ...loop }),
  ];

  document.querySelectorAll(".marquee").forEach((marquee) => {
    marquee.addEventListener("mouseenter", () => tweens.forEach((t) => t.pause()), { signal });
    marquee.addEventListener("mouseleave", () => tweens.forEach((t) => t.play()), { signal });
  });
}

function innovationReveal() {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: "#revealSection",
        start: "top 60%",
        end: "top 10%",
        scrub: 1.5,
      },
    })
    .to("#revealImage", { clipPath: "inset(0 0 0% 0)", ease: "none" }, 0)
    .to("#innerImg", { scale: 1, ease: "none" }, 0)
    .to(".rev-item", { opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "power2.out" }, 0.1);
}

function sectionReveals(signal: AbortSignal) {
  gsap.utils.toArray<HTMLElement>(".arch-gsap-reveal").forEach((el) => {
    const reveal = gsap.timeline({ paused: true });
    reveal.from(el, { opacity: 0, y: 40, duration: 1, ease: "power3.out" });
    if (el.id === "arch-header") {
      reveal.from(
        "#arch-header .arch-content > *",
        { opacity: 0, x: -30, duration: 0.8, stagger: 0.2, ease: "power2.out" },
        0,
      );
    }
    signal.addEventListener("abort", replay(el, reveal));
  });
}

/** Rotates the "Branding is …" word every two seconds. */
function wordRotator(signal: AbortSignal) {
  const rotator = $("#be-rotator");
  let index = 0;
  const timer = setInterval(() => {
    index = (index + 1) % rotator.children.length;
    rotator.style.transform = `translateY(-${index * 1.2}em)`;
  }, 2000);
  signal.addEventListener("abort", () => clearInterval(timer));
}

/** Pins the services section on desktop; on mobile uses native touch swipe and updates the progress bar. */
function horizontalServices(signal: AbortSignal) {
  const section = $<HTMLElement>(".services-section");
  const container = $("#horizontal-scroll");
  const bar = $("#p-bar");
  const media = gsap.matchMedia();

  media.add("(min-width: 901px)", () => {
    const scrollTrigger = {
      trigger: section,
      start: "top top",
      end: () => `+=${container.offsetWidth * 0.7}`,
    };

    gsap
      .timeline({
        scrollTrigger: { ...scrollTrigger, pin: true, scrub: 1, invalidateOnRefresh: true },
      })
      .to("#main-header", { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" })
      .to(
        container,
        { x: () => -(container.offsetWidth - window.innerWidth), duration: 8, ease: "none" },
        "+=0.3",
      );

    gsap.to(bar, {
      width: "100%",
      ease: "none",
      scrollTrigger: { ...scrollTrigger, scrub: 1 },
    });
  });

  media.add("(max-width: 900px)", () => {
    const onScroll = () => {
      const max = section.scrollWidth - section.clientWidth;
      bar.style.width = max > 0 ? `${(section.scrollLeft / max) * 100}%` : "0%";
    };
    onScroll();
    section.addEventListener("scroll", onScroll, { passive: true, signal });
    return () => section.removeEventListener("scroll", onScroll);
  });

  return () => media.revert();
}

/** Where the vision section is a scroll story. Keep it the same as in VisionStory.module.css. */
const VISION_STORY =
  "(min-width: 901px) and (min-height: 561px) and (prefers-reduced-motion: no-preference)";

/** Moves through the steps of the vision section; the CSS and VisionStage animate each change. */
function visionStory(where: ScrollTrigger.Vars) {
  const section = $("#visionStory");
  const steps = [...section.querySelectorAll<HTMLElement>("[data-state]")];

  const show = (progress: number) => {
    const position = progress * steps.length;
    const current = Math.min(Math.floor(position), steps.length - 1);
    section.dataset.step = String(current);
    steps.forEach((step, i) => {
      step.dataset.state = i < current ? "past" : i === current ? "on" : "next";
      step.style.setProperty("--fill", String(gsap.utils.clamp(0, 1, position - i)));
    });
  };

  ScrollTrigger.create({
    trigger: section,
    ...where,
    onUpdate: (self) => show(self.progress),
    onRefresh: (self) => show(self.progress),
  });
}

/** The headline rises word by word and the figures count up when the section arrives. */
function visionEntrance() {
  // Not ScrollTriggers: the section is pinned, which would end them while it is still on screen.
  const words = gsap.from("[data-vision-word]", {
    paused: true,
    yPercent: 120,
    duration: 0.9,
    stagger: 0.07,
    ease: "power4.out",
  });
  const stops = [replay($("#visionStory"), words)];
  gsap.utils.toArray<HTMLElement>("[data-vision-figure]").forEach((el) => {
    const total = Number(el.dataset.visionFigure);
    const count = { value: 0 };
    const write = (value: number) => {
      el.textContent = Math.round(value).toLocaleString("en-US") + (el.dataset.suffix ?? "");
    };
    const counting = gsap.fromTo(
      count,
      { value: 0 },
      {
        paused: true,
        value: total,
        duration: 2.2,
        ease: "power2.out",
        repeat: -1,
        repeatDelay: 1.4,
        onUpdate: () => write(count.value),
      },
    );
    stops.push(replay(el, counting));
  });
  return () => stops.forEach((stop) => stop());
}

/**
 * Runs the homepage animations. It wraps the page so that its cleanup, which
 * unpins the pinned sections, runs before React removes them from the DOM.
 */
export function HomeEffects({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // The phone's address bar sliding in and out must not re-measure the page mid-scroll.
    ScrollTrigger.config({ ignoreMobileResize: true });
    const controller = new AbortController();
    const { signal } = controller;
    const ctx = gsap.context(() => {});
    const vision = gsap.matchMedia();

    // The order matters: ScrollTrigger measures triggers in creation order.
    ctx.add(() => {
      innovationReveal();
      sectionReveals(signal);
    });
    ctx.add(() => marquees(signal));
    imageParallax(ctx, signal);
    wordRotator(signal);
    playIntro(ctx, signal);

    pageLoaded(signal).then(() => {
      if (signal.aborted) return;
      ctx.add(() => horizontalServices(signal));
      vision.add(VISION_STORY, () => visionStory({ start: "top top", end: "+=240%", pin: true }));
      vision.add("(prefers-reduced-motion: no-preference)", visionEntrance);
      // Small screens are not pinned: the steps change as the section passes.
      vision.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 900px), (prefers-reduced-motion: no-preference) and (max-height: 560px)",
        () => visionStory({ start: "top 45%", end: "top top" }),
      );
      ScrollTrigger.refresh();
    });

    return () => {
      controller.abort();
      vision.revert();
      ctx.revert();
    };
  }, []);

  return children;
}
