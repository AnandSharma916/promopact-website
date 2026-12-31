"use client";

import { useEffect, useRef, useState } from "react";
import type { ClientProject } from "@/lib/clients";
import { DeviceMockup } from "./DeviceMockup";

const INTERVAL_MS = 9000;

/** Service-card mockup that scrolls through client websites, one after another, without stopping. */
export function SiteSlideshow({ sites }: { sites: ClientProject[] }) {
  const [active, setActive] = useState(0);
  // The next website downloads only once the card has been on screen.
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval>;
    const onScreen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      setSeen(true);
      timer = setInterval(() => setActive((i) => (i + 1) % sites.length), INTERVAL_MS);
    });
    onScreen.observe(box.current!);
    return () => {
      onScreen.disconnect();
      clearInterval(timer);
    };
  }, [sites.length]);

  const next = (active + 1) % sites.length;
  return (
    <div
      ref={box}
      style={{ height: "min(400px, 46vh)", overflow: "hidden", borderRadius: 20, marginBottom: 25 }}
    >
      {sites.map((site, i) => (
        <div key={site.name} style={{ height: "100%", display: i === active ? "block" : "none" }}>
          <DeviceMockup
            project={site}
            variant="fill"
            loading={seen && i === next ? "eager" : "lazy"}
          />
        </div>
      ))}
    </div>
  );
}
