"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { SERVICES as ALL_SERVICES } from "@/lib/services";

type Detail = {
  label: string;
  /** Finishes the headline "Get your brand …". */
  word: string;
};

const DETAILS: Record<string, Detail> = {
  "/website-development": {
    label: "Website Development",
    word: "online.",
  },
  "/shopify-development": {
    label: "Shopify Development",
    word: "selling.",
  },
  "/social-media": {
    label: "Social Media",
    word: "followed.",
  },
  "/google-ai-modeling": {
    label: "Google AI Modeling",
    word: "found.",
  },
  "/ads-management": {
    label: "Ads Management",
    word: "clicked.",
  },
  "/youtube-management": {
    label: "YouTube Management",
    word: "watched.",
  },
  "/brand-kit-designing": {
    label: "Brand Kit Designing",
    word: "remembered.",
  },
  "/awards-celebrity-management": {
    label: "Awards & Celebrity",
    word: "celebrated.",
  },
  "/influencer-marketing": {
    label: "Influencer Marketing",
    word: "talked about.",
  },
  "/product-shoot": {
    label: "Product Shoot",
    word: "noticed.",
  },
};

const SERVICES = ALL_SERVICES.map(({ href, icon }) => ({ href, icon, ...DETAILS[href] }));
const COUNT = SERVICES.length;

/** Client work that streams out of the phone, to the left and to the right. Each links to its service. */
const STREAMS = [
  [
    { src: "hero/site-rupika", href: "/website-development" },
    { src: "ads/rikaya-care", href: "/ads-management" },
    { src: "hero/rupika/earrings", href: "/shopify-development" },
    { src: "social-work/light-hut-1", href: "/social-media" },
    { src: "hero/rupika/pendant", href: "/product-shoot" },
    { src: "opt/award2", href: "/awards-celebrity-management" },
  ],
  [
    { src: "packaging/rikaya-box-natural-black", href: "/brand-kit-designing" },
    { src: "hero/site-x-guard", href: "/website-development" },
    { src: "social-work/rikaya-2", href: "/influencer-marketing" },
    { src: "social-work/apl-6", href: "/youtube-management" },
    { src: "shopify/rikaya-natural-hair-colour-dark-brown-kit", href: "/shopify-development" },
    { src: "social-work/light-hut-5", href: "/google-ai-modeling" },
  ],
];

export function Hero() {
  const [{ active, before }, setTurn] = useState({ active: 0, before: -1 });
  const show = (i: number) =>
    setTurn((turn) => (turn.active === i ? turn : { active: i, before: turn.active }));
  const state = (i: number) => (i === active ? "on" : i === before ? "out" : "");

  return (
    <main className="hx">
      <div className="hx-glow" aria-hidden="true"></div>
      <div className="hx-copy">
        <h1 aria-label="Get your brand online, found, followed and remembered.">
          <span className="hx-line" aria-hidden="true">
            <span className="hx-rise">Get your brand</span>
          </span>
          <span className="hx-line" aria-hidden="true">
            <span className="hx-rise hx-words">
              {SERVICES.map((s, i) => (
                <span key={s.word} className={state(i)}>
                  {s.word}
                </span>
              ))}
            </span>
          </span>
        </h1>
        <div className="hx-side hx-fade">
          <p>
            Websites, social media, ads and branding, planned and run by one team.
          </p>
          <div className="hx-actions">
            <Link href="/contact-us" className="hx-btn">
              Start a project
            </Link>
            <a
              href="https://wa.me/919211990110"
              className="hx-btn hx-btn-line"
              target="_blank"
              rel="noopener"
            >
              <i className="fab fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Client work flies out of the phone's screen without a break. The services are linked below. */}
      <div className="hx-scene hx-fade" aria-hidden="true">
        <div className="hx-phone">
          {SERVICES.map((s, i) => (
            <span key={s.href} className={`hx-app ${state(i)}`}>
              <i className={s.icon}></i>
              {s.label}
            </span>
          ))}
        </div>
        <div className="hx-stream">
          {STREAMS.map((cards, side) =>
            cards.map(({ src, href }, i) => (
              <Link
                key={src}
                href={href}
                tabIndex={-1}
                draggable={false}
                className={src.startsWith("hero/site-") ? "hx-card hx-card-site" : "hx-card"}
                style={
                  {
                    "--side": side ? 1 : -1,
                    "--lane": [-1, 1, 0][i % 3] * (side ? -1 : 1),
                    // The right side runs half a step behind the left.
                    "--i": i + side / 2,
                  } as CSSProperties
                }
              >
                <img src={`/img/${src}.webp`} alt="" draggable={false} />
              </Link>
            )),
          )}
        </div>
      </div>

      {/* The active service's line fills up, then the next service takes over. */}
      <nav className="hx-services" aria-label="Our services">
        {SERVICES.map((s, i) => (
          <Link
            key={s.href}
            href={s.href}
            className={i === active ? "hx-service on" : "hx-service"}
            onPointerEnter={(e) => e.pointerType === "mouse" && show(i)}
            onFocus={() => show(i)}
          >
            {s.label}
            <span className="hx-progress" onAnimationEnd={() => show((active + 1) % COUNT)}></span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
