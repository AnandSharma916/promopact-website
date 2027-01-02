"use client";

import { useEffect, useRef, useState } from "react";

const INTERVAL_MS = 800;

type Slide = { src: string; alt: string };

/** Service-card image that cycles through its pictures while hovered. */
export function HoverSlideshow({ images }: { images: Slide[] }) {
  const [active, setActive] = useState(0);
  // The hidden pictures download on the first hover, not with the page.
  const [hovered, setHovered] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  const stop = () => clearInterval(timer.current);
  const start = () => {
    stop();
    setHovered(true);
    timer.current = setInterval(() => setActive((i) => (i + 1) % images.length), INTERVAL_MS);
  };
  useEffect(() => stop, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "min(400px, 46vh)",
        overflow: "hidden",
        borderRadius: "20px",
        marginBottom: "25px",
      }}
      onMouseEnter={start}
      onMouseLeave={stop}
    >
      {images.map((image, i) => (
        <img
          key={image.src}
          loading={hovered ? "eager" : "lazy"}
          src={image.src}
          alt={image.alt}
          title={image.alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: i === active ? "block" : "none",
          }}
        />
      ))}
    </div>
  );
}
