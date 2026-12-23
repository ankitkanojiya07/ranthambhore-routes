"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "./icons";

/**
 * Horizontal row of slides that scrolls with touch, trackpad or the arrow buttons,
 * with a "01 / 07" counter. Slides keep their own width via `slideClass`.
 */
export function Carousel({
  children,
  label,
  slideClass = "w-[80%] sm:w-[46%] lg:w-[31%]",
  light = false,
}: {
  children: ReactNode;
  label: string;
  slideClass?: string;
  light?: boolean;
}) {
  const track = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const [current, setCurrent] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const step = first ? first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    setCurrent(end ? items.length - 1 : Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
    setAtStart(el.scrollLeft < 8);
    setAtEnd(end);
  }, [items.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0")), behavior: "smooth" });
  };

  const btn = `grid size-12 place-items-center border transition-colors disabled:cursor-default disabled:opacity-30 ${
    light ? "border-white/40 text-white enabled:hover:bg-white enabled:hover:text-ink" : "border-line text-ink enabled:hover:border-ink enabled:hover:bg-ink enabled:hover:text-white"
  }`;

  return (
    <div aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth md:gap-8"
      >
        {items.map((child, i) => (
          <li key={i} className={`shrink-0 snap-start ${slideClass}`} aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            {child}
          </li>
        ))}
      </ul>
      <div className={`mt-10 flex items-center justify-between gap-6 border-t pt-6 ${light ? "border-white/15" : "border-line"}`}>
        <p className={`font-display text-xl tabular-nums ${light ? "text-white" : "text-ink"}`}>
          {String(current + 1).padStart(2, "0")}
          <span className={light ? "text-white/45" : "text-muted"}> / {String(items.length).padStart(2, "0")}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => move(-1)} disabled={atStart} aria-label="Previous">
            <ArrowRight width={16} height={16} className="rotate-180" />
          </button>
          <button type="button" className={btn} onClick={() => move(1)} disabled={atEnd} aria-label="Next">
            <ArrowRight width={16} height={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
