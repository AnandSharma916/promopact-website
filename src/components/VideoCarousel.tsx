"use client";

import { useEffect, useRef } from "react";

const VIDEOS = ["/img/opt/web.mp4", "/img/opt/web-work.mp4", "/img/opt/web2.mp4", "/img/opt/web3.mp4"];
const INTERVAL_MS = 5000;
const FADE_MS = 1000;

/** Background video that fades to the next clip every few seconds. */
export function VideoCarousel() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let index = 0;
    let fade: ReturnType<typeof setTimeout>;

    const onLoaded = () => {
      video.play().catch(() => {});
      video.classList.remove("fade-out");
    };
    // Off screen, the clips neither play nor download.
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "300px" },
    );
    observer.observe(video);

    const interval = setInterval(() => {
      if (!visible) return;
      video.classList.add("fade-out");
      fade = setTimeout(() => {
        index = (index + 1) % VIDEOS.length;
        video.src = VIDEOS[index];
        video.addEventListener("loadeddata", onLoaded, { once: true });
        video.load();
      }, FADE_MS);
    }, INTERVAL_MS);

    return () => {
      observer.disconnect();
      clearInterval(interval);
      clearTimeout(fade);
      video.removeEventListener("loadeddata", onLoaded);
    };
  }, []);

  return <video ref={ref} id="bg-video" src={VIDEOS[0]} preload="none" muted loop playsInline />;
}
