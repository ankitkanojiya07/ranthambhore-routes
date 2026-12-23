"use client";

import { useCallback, useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import type { PhotoId } from "@/data/photos";
import { Img } from "./Img";
import { Pause, Play } from "./icons";

export type Slide = {
  photo: PhotoId;
  caption: string;
  /** object-position on narrow screens, so the subject stays in frame when the photo is cropped tall */
  mobile: string;
  desktop?: string;
};

const INTERVAL = 6500; // ms each photo stays on screen

/**
 * Full-bleed cross-fading photo slideshow for the home page hero.
 * - Only the current and next photos are downloaded; the rest load as the show reaches them.
 * - Pauses while the tab is hidden, and doesn't auto-play for visitors who prefer reduced motion.
 * - Pause / play button and dots for keyboard and screen-reader users (WCAG 2.2.2).
 */
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** `action` (e.g. a button) is placed on the same bottom line as the caption and slide controls. */
export function HeroSlideshow({ slides, action }: { slides: Slide[]; action?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0, 1]));
  // null = the visitor hasn't pressed pause/play: auto-play unless they prefer reduced motion.
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
  const playing = userPlaying ?? !reducedMotion;

  const go = useCallback(
    (i: number) => {
      const next = (i + slides.length) % slides.length;
      setIndex(next);
      // Make sure this slide and the one after it are mounted (i.e. start downloading).
      setLoaded((s) => (s.has(next) && s.has((next + 1) % slides.length) ? s : new Set([...s, next, (next + 1) % slides.length])));
    },
    [slides.length],
  );

  // Advance automatically while playing and the tab is visible.
  useEffect(() => {
    if (!playing) return;
    let timer = window.setTimeout(() => go(index + 1), INTERVAL);
    const onVisibility = () => {
      window.clearTimeout(timer);
      if (document.visibilityState === "visible") timer = window.setTimeout(() => go(index + 1), INTERVAL);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [playing, index, go]);


  return (
    <>
      {/* Photos */}
      <div className="absolute inset-0 -z-20" aria-roledescription="carousel" aria-label="Photos from Ranthambore">
        {slides.map((s, i) =>
          loaded.has(i) ? (
            <div
              key={s.photo}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
              aria-hidden={i !== index}
            >
              <div
                className={`absolute inset-0 ${i === index ? "hero-kenburns" : ""}`}
                style={{ "--pos-m": s.mobile, "--pos-d": s.desktop ?? "50% 50%" } as CSSProperties}
              >
                <Img photo={s.photo} fill priority={i === 0} sizes="100vw" className="[object-position:var(--pos-m)] md:[object-position:var(--pos-d)]" />
              </div>
            </div>
          ) : null,
        )}
      </div>

      {/* Bottom bar: action on the left; caption and slide controls on the right, on one line */}
      <div className="absolute inset-x-0 bottom-0 z-10 text-white">
        <div className="container-x flex flex-col-reverse items-stretch gap-6 pb-24 md:flex-row md:items-center md:justify-between md:gap-10 md:pb-10">
          <div>{action}</div>
          {/* On large screens, keep clear of the floating WhatsApp button (right 1.5rem, 3.5rem wide) */}
          <div className="flex min-w-0 items-center justify-end gap-6 lg:mr-[max(0px,calc(6rem-max(0px,(100vw-84rem)/2)-min(4vw,3rem)))]">
            <p className="hidden min-w-0 truncate text-[0.68rem] tracking-[0.2em] text-white/80 uppercase md:block">
              <span className="text-brand-light tabular-nums">
                {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>
              <span className="mx-2 text-white/40">—</span>
              {slides[index].caption}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.photo}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show photo ${i + 1}: ${s.caption}`}
                  aria-current={i === index}
                  className="group/dot grid h-6 place-items-center"
                >
                  <span className={`block h-px transition-all duration-500 ${i === index ? "w-10 bg-white" : "w-5 bg-white/45 group-hover/dot:bg-white"}`} />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setUserPlaying(!playing)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="ml-2 grid size-6 place-items-center text-white/80 hover:text-white"
              >
                {playing ? <Pause width={12} height={12} /> : <Play width={12} height={12} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
