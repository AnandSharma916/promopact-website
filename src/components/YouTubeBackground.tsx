"use client";

import { useEffect, useRef, useState } from "react";
import { BackgroundVideo } from "@/components/BackgroundVideo";

const ORIGIN = "https://www.youtube.com";
const PLAYING = 1;

/**
 * Muted YouTube video used as a backdrop. The local clip shows until YouTube
 * reports that it is playing, so a slow or blocked video never leaves a black box.
 */
export function YouTubeBackground({ id, fallback }: { id: string; fallback: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // The player only reports its state after a "listening" message, so ask until it answers.
    const ask = setInterval(() => {
      frame.current?.contentWindow?.postMessage('{"event":"listening","id":1}', ORIGIN);
    }, 500);
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== ORIGIN || event.source !== frame.current?.contentWindow) return;
      clearInterval(ask);
      try {
        const { info } = JSON.parse(event.data);
        if ((info?.playerState ?? info) === PLAYING) setPlaying(true);
      } catch {
        // Not a player message.
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      clearInterval(ask);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <>
      {!playing && <BackgroundVideo src={fallback} />}
      <iframe
        ref={frame}
        title="Google AI Modeling video"
        tabIndex={-1}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          border: 0,
          pointerEvents: "none",
          opacity: playing ? 1 : 0,
          transition: "opacity 0.8s",
        }}
        src={`${ORIGIN}/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&rel=0&playsinline=1&enablejsapi=1`}
        allow="autoplay; encrypted-media"
      ></iframe>
    </>
  );
}
