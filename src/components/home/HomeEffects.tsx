"use client";

import { useLayoutEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const INTRO_WORDS = ["STRATEGY.", "EXECUTION.", "PROMOPACT."];

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;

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
      .set(".intro-overlay", { display: "none" })
      .from(".hx-rise", { yPercent: 115, duration: 1.1, stagger: 0.12 }, 0.45)
      .from(".hx-fade", { y: 28, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.8)
      .from(".hx-service", { y: 24, opacity: 0, duration: 0.8, stagger: 0.04, clearProps: "transform,opacity" }, 0.9);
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

function sectionReveals() {
  gsap.utils.toArray<HTMLElement>(".arch-gsap-reveal").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
    });
  });
  gsap.from("#arch-header .arch-content > *", {
    opacity: 0,
    x: -30,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out",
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

/** Endless review slider; the cards are rendered twice, so half the width is one loop. */
function reviewSlider(signal: AbortSignal) {
  const track = $("#reviewTrack");
  const loopWidth = track.scrollWidth / 2;
  let x = 0;
  let frame = 0;

  const step = () => {
    x -= 0.5;
    if (Math.abs(x) >= loopWidth) x = 0;
    gsap.set(track, { x });
    frame = requestAnimationFrame(step);
  };
  const stop = () => cancelAnimationFrame(frame);
  const start = () => {
    stop();
    frame = requestAnimationFrame(step);
  };

  start();
  track.addEventListener("mouseenter", stop, { signal });
  track.addEventListener("mouseleave", start, { signal });
  signal.addEventListener("abort", stop);
}

/** Pins the services section and scrolls its cards sideways. */
function horizontalServices() {
  const container = $("#horizontal-scroll");
  const scrollTrigger = {
    trigger: ".services-section",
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

  gsap.to("#p-bar", {
    width: "100%",
    ease: "none",
    scrollTrigger: { ...scrollTrigger, scrub: 1 },
  });
}

/** Pins the vision section while the banner shrinks into its slot. */
function visionTimeline() {
  // Small screens show the section as normal content (see home-refresh.css).
  if (window.matchMedia("(max-width: 900px)").matches) return;
  const zone = $("#sonicLandingZone").getBoundingClientRect();
  const pin = $("#sonicPinSection").getBoundingClientRect();

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#sonicPinSection",
      start: "top top",
      end: "+=130%",
      scrub: 1,
      pin: true,
      invalidateOnRefresh: true,
    },
  });
  gsap.set("#interfacePanel", { visibility: "visible", opacity: 0 });
  timeline
    .to(
      "#sonicTraveler",
      {
        x: zone.left - pin.left,
        y: zone.top - pin.top,
        width: zone.width,
        height: zone.height,
        borderRadius: "24px",
        duration: 3,
        ease: "power2.inOut",
      },
      0,
    )
    .to("#interfacePanel", { opacity: 1, duration: 1 }, 1.8)
    .to("#detailsContent", { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" }, 2.4);
}

/**
 * Runs the homepage animations. It wraps the page so that its cleanup, which
 * unpins the pinned sections, runs before React removes them from the DOM.
 */
export function HomeEffects({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const controller = new AbortController();
    const { signal } = controller;
    const ctx = gsap.context(() => {});
    let visionCtx: gsap.Context | undefined;
    let resizeTimer: ReturnType<typeof setTimeout>;

    // The order matters: ScrollTrigger measures triggers in creation order.
    ctx.add(() => {
      innovationReveal();
      sectionReveals();
    });
    ctx.add(() => marquees(signal));
    imageParallax(ctx, signal);
    wordRotator(signal);
    reviewSlider(signal);
    playIntro(ctx, signal);

    pageLoaded(signal).then(() => {
      if (signal.aborted) return;
      ctx.add(horizontalServices);
      visionCtx = gsap.context(visionTimeline);
      ScrollTrigger.refresh();
    });

    window.addEventListener(
      "resize",
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (signal.aborted || !visionCtx) return;
          visionCtx.revert();
          visionCtx = gsap.context(visionTimeline);
        }, 250);
      },
      { signal },
    );

    return () => {
      controller.abort();
      clearTimeout(resizeTimer);
      visionCtx?.revert();
      ctx.revert();
    };
  }, []);

  return children;
}
