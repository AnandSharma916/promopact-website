"use client";

import { useEffect } from "react";

/** Highlights the sidebar link of the policy section currently in view. */
export function SectionSpy({ sections = "section" }: { sections?: string }) {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(sections);
    const links = document.querySelectorAll<HTMLAnchorElement>(".sidebar-link");

    const onScroll = () => {
      let current = "";
      targets.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) current = section.id;
      });
      links.forEach((link) => {
        link.classList.toggle("active-section", (link.getAttribute("href") ?? "").includes(current));
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  return null;
}
