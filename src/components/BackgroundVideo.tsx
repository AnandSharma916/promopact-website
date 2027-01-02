"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster?: string;
  /** An upright (4:5) version for phones. The page gives the box that shape. */
  portrait?: string;
  /** What the video shows, when it says something the page does not. */
  label?: string;
};

/** Muted looping background video. It downloads and plays only near the screen. */
export function BackgroundVideo({ src, poster, portrait, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "800px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={portrait ? undefined : src}
      aria-label={label}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      style={{
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    >
      {portrait && (
        <>
          <source src={portrait} media="(max-width: 768px) and (orientation: portrait)" type="video/mp4" />
          <source src={src} type="video/mp4" />
        </>
      )}
    </video>
  );
}
