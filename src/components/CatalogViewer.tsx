"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { CATALOG_CHAPTERS, CATALOG_SLIDES, slideImage } from "@/lib/catalog";
import styles from "./CatalogViewer.module.css";

const LAST = CATALOG_SLIDES.length - 1;

/** The catalogue as a slider: swipe, arrow keys, chapter tabs, thumbnails and full screen. */
export function CatalogViewer() {
  const viewer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  const width = useRef(0);
  const [index, setIndex] = useState(0);
  const chapter = CATALOG_CHAPTERS.findLast(({ start }) => start <= index)!;

  const show = (target: number) => {
    const el = track.current!;
    const next = Math.max(0, Math.min(LAST, target));
    // A long jump would scroll through every slide on the way, so it is instant.
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smooth = !calm && Math.abs(next - current.current) === 1;
    el.scrollTo({ left: next * el.clientWidth, behavior: smooth ? "smooth" : "instant" });
  };

  const onScroll = () => {
    const el = track.current!;
    // Mid-resize the old position no longer matches a slide; the observer below corrects it.
    if (el.clientWidth !== width.current) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    if (next === current.current) return;
    current.current = next;
    setIndex(next);
  };

  // Keep the same slide in place when the window or full screen changes the width.
  useEffect(() => {
    const el = track.current!;
    width.current = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width.current) return;
      width.current = el.clientWidth;
      el.scrollTo({ left: current.current * width.current, behavior: "instant" });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const strip = thumbs.current!;
    const thumb = strip.children[index] as HTMLElement;
    strip.scrollTo({ left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2, behavior: "smooth" });
  }, [index]);

  const onKeyDown = (event: KeyboardEvent) => {
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: LAST }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    show(target);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void viewer.current!.requestFullscreen?.();
  };

  return (
    <div ref={viewer} className={styles.viewer} onKeyDown={onKeyDown}>
      <div className={styles.chapters}>
        {CATALOG_CHAPTERS.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={item === chapter}
            onClick={() => show(item.start)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <div
          ref={track}
          className={styles.track}
          onScroll={onScroll}
          tabIndex={0}
          role="region"
          aria-label="Catalog slides"
        >
          {CATALOG_SLIDES.map((alt, i) => (
            <div key={alt} className={styles.slide}>
              <img src={slideImage(i)} alt={alt} title={alt} loading={i === 0 ? undefined : "lazy"} />
            </div>
          ))}
        </div>
        <button type="button" className={styles.prev} aria-label="Previous slide" disabled={index === 0} onClick={() => show(index - 1)}>
          <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
        </button>
        <button type="button" className={styles.next} aria-label="Next slide" disabled={index === LAST} onClick={() => show(index + 1)}>
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
      </div>

      <div className={styles.bar}>
        <p aria-live="polite">{CATALOG_SLIDES[index]}</p>
        <span className={styles.count}>
          {index + 1} / {LAST + 1}
        </span>
        <button type="button" aria-label="Full screen" onClick={toggleFullscreen}>
          <i className="fa-solid fa-expand" aria-hidden="true"></i>
        </button>
      </div>

      <div ref={thumbs} className={styles.thumbs}>
        {CATALOG_SLIDES.map((alt, i) => (
          <button key={alt} type="button" aria-label={`Slide ${i + 1}: ${alt}`} aria-current={i === index} onClick={() => show(i)}>
            <img src={slideImage(i, true)} alt={`Thumbnail: ${alt}`} title={alt} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
