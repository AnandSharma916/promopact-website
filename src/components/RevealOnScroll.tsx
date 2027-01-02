"use client";

import { useEffect } from "react";
import { onScreen } from "@/lib/onScreen";

type Props = {
  selector?: string;
  activeClasses?: string[];
  threshold?: number;
};

const DEFAULT_CLASSES = ["active", "visible"];

/** Adds classes to matching elements while they are in view, so they animate on every visit. */
export function RevealOnScroll({
  selector = ".reveal, .fade-in",
  activeClasses = DEFAULT_CLASSES,
  threshold = 0.1,
}: Props) {
  const classes = activeClasses.join(" ");

  useEffect(() => {
    const names = classes.split(" ");
    return onScreen(
      document.querySelectorAll(selector),
      (el) => el.classList.add(...names),
      (el) => el.classList.remove(...names),
      threshold,
    );
  }, [selector, classes, threshold]);

  return null;
}
