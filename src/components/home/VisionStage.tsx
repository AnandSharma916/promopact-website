"use client";

import { useEffect, useRef, useState } from "react";
import { landDots, onGlobe, type Point } from "@/lib/landDots";
import { PAGE_ONE_SEARCHES } from "@/lib/seo";
import styles from "./VisionStage.module.css";

/** Client work that circles the globe: websites in the first step, posts in the second. */
const RINGS = [
  ["hero/site-janson", "hero/site-x-guard", "hero/site-kinny", "hero/site-light-hut", "hero/site-jyoti", "hero/site-rupika"],
  ["social-work/x-guard-5", "social-work/light-hut-1", "social-work/x-guard-1", "social-work/mediplus-1", "social-work/light-hut-4", "social-work/mediplus-4"],
];
const SEARCH_STEP = 2;

type Stop = { place: string; at: [lat: number, lon: number]; bar: string; title: string; text: string; ranked?: boolean };

const HOME: [lat: number, lon: number] = [28.6, 77.2];

/** A client's page 1 result, from PAGE_ONE_SEARCHES. */
const ranked = (place: string, at: Stop["at"], client: string): Stop => {
  const { search } = PAGE_ONE_SEARCHES.find((item) => item.client === client)!;
  return { place, at, bar: search, title: client, text: "Page 1 of Google", ranked: true };
};
/** A market we serve (see lib/locations). No ranking is claimed here: the sheet has none for it. */
const served = (place: string, at: Stop["at"], service: string): Stop => ({
  place,
  at,
  bar: `Delhi to ${place}`,
  title: service,
  text: `For brands in ${place}`,
});

/** Where the arrows from Delhi land, in the order they are visited. */
const STOPS: Stop[] = [
  ranked("Brazil", [-15.8, -47.9], "Mediplus India"),
  served("Dubai", [25.2, 55.3], "Website Development"),
  ranked("Sri Lanka", [7.5, 80.7], "Kinny"),
  served("London", [51.5, -0.1], "Social Media"),
  served("Singapore", [1.35, 103.8], "Performance Marketing"),
  served("Australia", [-33.9, 151.2], "Shopify Development"),
  ranked("Delhi", HOME, "Fan Air India"),
];

/** First every arrow leaves Delhi, one after another. Then each place is visited. */
const LAUNCH_MS = 3200;
const STOP_MS = 4800;
/** Within a visit, in seconds: the camera comes back to Delhi, then follows the arrow. */
const TAKE_OFF = 0.7;
const FLIGHT = 1.5;

const ease = (from: number, to: number, rate: number) => from + (to - from) * rate;
/** The short way round from one longitude to another. */
const turnTo = (from: number, to: number) => ((((to - from + 180) % 360) + 360) % 360) - 180;

/** The flight path from Delhi to a place, lifted off the ground in the middle. */
function flightPath([lat, lon]: [number, number]): Point[] {
  const a = onGlobe(...HOME);
  const b = onGlobe(lat, lon);
  const angle = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  if (angle < 0.05) return [];
  return Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    const lift = (1 + 0.22 * Math.sin(Math.PI * t)) / Math.sin(angle);
    const from = Math.sin((1 - t) * angle) * lift;
    const to = Math.sin(t * angle) * lift;
    return [a[0] * from + b[0] * to, a[1] * from + b[1] * to, a[2] * from + b[2] * to];
  });
}

/**
 * A dotted globe. Client websites fly out of it and circle it, then posts do, then arrows
 * leave Delhi for every place in STOPS and it follows them there, one by one. The step is read from `data-step` on #visionStory,
 * which HomeEffects sets while scrolling.
 */
export function VisionStage() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  // -1 while all the arrows are leaving Delhi.
  const [found, setFound] = useState(-1);

  useEffect(() => {
    const box = stage.current!;
    const ctx = canvas.current!.getContext("2d")!;
    const section = box.closest<HTMLElement>("#visionStory")!;
    const rings = [...box.querySelectorAll<HTMLElement>("[data-ring]")].map(
      (ring) => [...ring.children] as HTMLElement[],
    );
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = landDots();
    const home = onGlobe(...HOME);
    const places = STOPS.map(({ at }) => onGlobe(...at));
    const paths = STOPS.map(({ at }) => flightPath(at));

    let width = 0;
    let height = 0;
    let lon = 40;
    let lat = 18;
    let spin = 0;
    let zoom = 0;
    const out = [0, 0];
    let target = -1;
    let targetSince = 0;
    let searching = false;
    let last = 0;
    let frame = 0;

    const draw = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      const step = still ? SEARCH_STEP : Number(section.dataset.step);
      const rate = still ? 1 : 1 - Math.exp(-seconds * 3.4);

      // Each time the last step begins, the searches start again from the first.
      if ((step === SEARCH_STEP) !== searching) {
        searching = !searching;
        target = -1;
        targetSince = now;
        setFound(-1);
      } else if (searching && !still && now - targetSince > (target < 0 ? LAUNCH_MS : STOP_MS)) {
        target = (target + 1) % STOPS.length;
        targetSince = now;
        setFound(target);
      }

      if (searching) {
        const away = target >= 0 && (now - targetSince) / 1000 > TAKE_OFF;
        const [toLat, toLon] = away ? STOPS[target].at : HOME;
        lon += turnTo(lon, toLon) * rate;
        lat = ease(lat, toLat * 0.75, rate);
      } else {
        lon -= seconds * 14;
        lat = ease(lat, 18, rate);
      }
      zoom = ease(zoom, searching ? 1 : 0, rate);
      spin += seconds * 0.36;

      const radius = ease(Math.min(width * 0.27, height * 0.33), Math.min(width * 0.42, height * 0.38), zoom);
      const cx = width / 2;
      const cy = height * ease(0.5, 0.54, zoom);
      const yaw = (lon * Math.PI) / 180;
      const tilt = (lat * Math.PI) / 180;
      const [sinYaw, cosYaw, sinTilt, cosTilt] = [Math.sin(yaw), Math.cos(yaw), Math.sin(tilt), Math.cos(tilt)];
      const project = ([x, y, z]: Point): Point => {
        const depth = x * sinYaw + z * cosYaw;
        return [
          cx + radius * (x * cosYaw - z * sinYaw),
          cy - radius * (y * cosTilt - depth * sinTilt),
          y * sinTilt + depth * cosTilt,
        ];
      };

      ctx.clearRect(0, 0, width, height);
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.9, cx, cy, radius * 1.18);
      halo.addColorStop(0, "rgba(255, 92, 156, 0.5)");
      halo.addColorStop(1, "rgba(255, 92, 156, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);
      const ball = ctx.createRadialGradient(cx - radius * 0.4, cy - radius * 0.5, 0, cx, cy, radius);
      ball.addColorStop(0, "rgba(110, 28, 124, 0.94)");
      ball.addColorStop(1, "rgba(32, 6, 42, 0.94)");
      ctx.fillStyle = ball;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      const size = Math.max(1.3, radius * 0.0125);
      ctx.fillStyle = "#ffc4dd";
      for (const dot of dots) {
        const [x, y, z] = project(dot);
        if (z < 0.02) continue;
        ctx.globalAlpha = 0.2 + z * 0.75;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      if (zoom > 0.05) {
        const age = (now - targetSince) / 1000;
        const glide = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
        ctx.lineCap = "round";

        /** Draws a path as far as `part` of it (0 to 1), with an arrowhead at its end. */
        const arrow = (path: Point[], part: number, color: string, line: number, head: number) => {
          const end = part * (path.length - 1);
          if (!path.length || end <= 0) return;
          const points = path.slice(0, Math.floor(end) + 1);
          const a = path[Math.floor(end)];
          const b = path[Math.min(Math.floor(end) + 1, path.length - 1)];
          const between = end % 1;
          points.push([ease(a[0], b[0], between), ease(a[1], b[1], between), ease(a[2], b[2], between)]);
          ctx.strokeStyle = ctx.fillStyle = color;
          ctx.lineWidth = line;
          ctx.beginPath();
          let drawing = false;
          let from = [0, 0];
          let tip = [0, 0];
          for (const point of points) {
            const [x, y, z] = project(point);
            // Hidden only where the globe itself is in front.
            if (z < 0 && Math.hypot(x - cx, y - cy) < radius) drawing = false;
            else if (drawing) ctx.lineTo(x, y);
            else {
              ctx.moveTo(x, y);
              drawing = true;
            }
            if (Math.hypot(x - tip[0], y - tip[1]) > 0.5) from = tip;
            tip = [x, y];
          }
          ctx.stroke();
          if (!drawing) return;
          const way = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
          ctx.beginPath();
          ctx.moveTo(tip[0] + Math.cos(way) * head * 0.5, tip[1] + Math.sin(way) * head * 0.5);
          for (const side of [2.55, -2.55]) {
            ctx.lineTo(tip[0] + Math.cos(way + side) * head, tip[1] + Math.sin(way + side) * head);
          }
          ctx.fill();
        };
        const pin = (at: Point, color: string, size: number, waves: boolean) => {
          const [x, y, z] = project(at);
          if (z < 0) return;
          if (waves && !still) {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            for (const delay of [0, 0.5]) {
              const wave = (now / 1400 + delay) % 1;
              ctx.globalAlpha = zoom * (1 - wave);
              ctx.beginPath();
              ctx.arc(x, y, size + wave * radius * 0.18, 0, Math.PI * 2);
              ctx.stroke();
            }
          }
          ctx.globalAlpha = zoom;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        };
        const name = (text: string, at: Point, strong: boolean) => {
          const [x, y, z] = project(at);
          if (z < 0.15) return;
          ctx.globalAlpha = zoom * (strong ? 1 : 0.85);
          ctx.font = `${strong ? 700 : 600} ${Math.max(11, radius * 0.06)}px Inter, sans-serif`;
          ctx.textAlign = "center";
          ctx.lineWidth = 4;
          ctx.strokeStyle = "rgba(32, 6, 42, 0.85)";
          ctx.strokeText(text, x, y - 14);
          ctx.fillStyle = "#fff";
          ctx.fillText(text, x, y - 14);
        };

        // How far each arrow has come: all of them at the start, then the current one again.
        const launched = (i: number) => (still || target >= 0 ? 1 : glide((age - 0.3 - i * 0.22) / 1.3));
        const flown = still || target < 0 ? 0 : glide((age - TAKE_OFF) / FLIGHT);
        paths.forEach((path, i) => {
          if (i === target) return;
          ctx.globalAlpha = zoom * (target < 0 ? 0.95 : 0.35);
          arrow(path, launched(i), target < 0 ? "#ffd35c" : "#ff9cc6", target < 0 ? 2.2 : 1.6, target < 0 ? 11 : 7);
        });
        places.forEach((at, i) => {
          if (at[0] === home[0] || i === target || launched(i) < 1) return;
          pin(at, "#fff", 3.5, false);
          if (target < 0 || still) name(STOPS[i].place, at, false);
        });
        pin(home, target < 0 || STOPS[target].at === HOME ? "#ffd35c" : "#fff", 5.5, target < 0 || STOPS[target].at === HOME || flown < 1);
        if (target < 0 || flown < 0.6 || STOPS[target].at === HOME) name("Delhi", home, true);
        if (target >= 0) {
          ctx.globalAlpha = zoom;
          arrow(paths[target], flown, "#ffd35c", 3, 15);
          if (flown === 1 && STOPS[target].at !== HOME) {
            pin(places[target], "#ffd35c", 6.5, true);
            name(STOPS[target].place, places[target], true);
          }
        }
        ctx.globalAlpha = 1;
      }

      rings.forEach((cards, ring) => {
        out[ring] = ease(out[ring], step === ring ? 1 : 0, rate);
        const away = out[ring];
        cards.forEach((card, i) => {
          card.style.visibility = away < 0.02 ? "hidden" : "visible";
          if (away < 0.02) return;
          // Each card starts inside the globe and winds its way outwards.
          const angle = spin + (i / cards.length) * Math.PI * 2 - (1 - away) * 2.4;
          const depth = Math.cos(angle);
          const x = Math.sin(angle) * (width - card.offsetWidth) * 0.5 * away;
          const y = depth * height * 0.15 * away;
          const scale = (0.78 + depth * 0.24) * away;
          card.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotateY(${Math.sin(angle) * 24}deg) scale(${scale})`;
          // The canvas has z-index 10; cards at the back pass behind it.
          card.style.zIndex = String(depth < 0 ? 5 + Math.round(depth * 4) : 11 + Math.round(depth * 8));
          card.style.opacity = String(Math.min(1, away * 1.6) * (0.72 + Math.min(0, depth) * 0.4 + Math.min(1, Math.max(0, depth * 4)) * 0.28));
        });
      });
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const resize = new ResizeObserver(() => {
      const scale = Math.min(window.devicePixelRatio, 2);
      width = box.clientWidth;
      height = box.clientHeight;
      canvas.current!.width = width * scale;
      canvas.current!.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw(performance.now());
    });
    resize.observe(box);
    // It only runs while it can be seen.
    const onScreen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || still) return;
      // The arrows leave Delhi afresh each time the globe comes back into view.
      searching = false;
      frame = requestAnimationFrame(loop);
    });
    onScreen.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
    };
  }, []);

  const stop = STOPS[found];
  return (
    <div
      ref={stage}
      className={styles.stage}
      role="img"
      aria-label={`A globe with our client work around it, and arrows from Delhi to the places we work for. ${STOPS.map(({ place, bar, title, text, ranked }) => (ranked ? `${title} is on page 1 of Google for “${bar}”.` : `${place}: ${title.toLowerCase()} ${text.toLowerCase().replace(place.toLowerCase(), place)}.`)).join(" ")}`}
    >
      <canvas ref={canvas} className={styles.globe}></canvas>
      {RINGS.map((files, ring) => (
        <div key={ring} data-ring={ring} className={ring ? styles.posts : styles.sites}>
          {files.map((file) => {
            const label = file.split("/").pop()!.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
            return (
              <div key={file} className={styles.card}>
                <img src={`/img/${file}.webp`} alt={`Promopact client work - ${label}`} title={label} loading="lazy" />
              </div>
            );
          })}
        </div>
      ))}
      <div className={styles.search}>
        <i className={`fa-solid ${stop?.ranked ? "fa-magnifying-glass" : "fa-plane-departure"}`}></i>
        <span key={found} className={styles.query}>
          {stop ? stop.bar : "From Delhi to the world"}
        </span>
      </div>
      <div className={styles.found}>
        {stop && (
          <div key={found} className={styles.client}>
            <strong>{stop.title}</strong>
            <span data-ranked={stop.ranked}>
              <i className={`fa-solid ${stop.ranked ? "fa-circle-check" : "fa-location-dot"}`}></i> {stop.text}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
