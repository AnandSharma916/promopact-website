"use client";

import { useEffect } from "react";

type Props = {
  selector?: string;
  activeClasses?: string[];
  threshold?: number;
  once?: boolean;
};

const DEFAULT_CLASSES = ["active", "visible"];

/** Adds classes to matching elements when they scroll into view. */
export function RevealOnScroll({
  selector = ".reveal, .fade-in",
  activeClasses = DEFAULT_CLASSES,
  threshold = 0.1,
  once = false,
}: Props) {
  const classes = activeClasses.join(" ");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add(...classes.split(" "));
          if (once) observer.unobserve(entry.target);
        }
      },
      { threshold },
    );
    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector, classes, threshold, once]);

  return null;
}
