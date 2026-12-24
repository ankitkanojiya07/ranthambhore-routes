"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import type { Photo } from "@/data/photos";
import { ArrowRight, Cross } from "./icons";

type Tile = { x: number; y: number; w: number; h: number };

/**
 * Places photos, in order, into the shortest of `cols` equal-width columns, then scales every
 * column to one shared height so they all finish on the same line. The small difference is
 * absorbed by cropping. Tile values are percentages of the grid.
 */
function layout(items: Photo[], cols: number): { ratio: number; tiles: Tile[] } {
  const n = Math.max(1, Math.min(cols, items.length));
  const heights: number[] = Array(n).fill(0);
  const placed = items.map((p) => {
    const col = heights.indexOf(Math.min(...heights));
    const h = p.height / p.width;
    const y = heights[col];
    heights[col] += h;
    return { col, y, h };
  });
  // Geometric mean: shares the cropping between the tall and the short columns.
  const target = Math.exp(heights.reduce((sum, h) => sum + Math.log(h), 0) / n);
  return {
    ratio: n / target,
    tiles: placed.map(({ col, y, h }) => ({
      x: (col / n) * 100,
      y: (y / heights[col]) * 100,
      w: 100 / n,
      h: (h / heights[col]) * 100,
    })),
  };
}

const breakpoints = ["sm", "md", "xl"] as const;

/**
 * Photo grid whose columns all end level, with a keyboard-friendly lightbox.
 * `columns` is the column count on phones, from 768px and from 1280px.
 */
export function Gallery({ items, columns = [2, 4, 5] }: { items: Photo[]; columns?: [number, number, number] }) {
  const layouts = columns.map((c) => layout(items, c));
  const gridVars = Object.fromEntries(layouts.map((l, b) => [`--ratio-${breakpoints[b]}`, l.ratio.toFixed(4)])) as CSSProperties;
  const tileVars = (i: number) =>
    Object.fromEntries(
      layouts.flatMap((l, b) => (["x", "y", "w", "h"] as const).map((k) => [`--${k}-${breakpoints[b]}`, `${l.tiles[i][k].toFixed(4)}%`])),
    ) as CSSProperties;

  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [index, close, step]);

  const current = index === null ? null : items[index];

  return (
    <>
      <ul className="level-grid" style={gridVars}>
        {items.map((p, i) => (
          <li key={p.src} style={tileVars(i)}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block size-full overflow-hidden bg-sand"
              aria-label={`Open photo: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[60] flex flex-col bg-umber/95 text-white"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 text-sm text-white/70">
            <span>
              {index! + 1} / {items.length}
            </span>
            <button type="button" onClick={close} className="grid size-11 place-items-center" aria-label="Close" autoFocus>
              <Cross width={26} height={26} />
            </button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center border border-white/30 hover:bg-white hover:text-ink"
              aria-label="Previous photo"
            >
              <ArrowRight className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center border border-white/30 hover:bg-white hover:text-ink"
              aria-label="Next photo"
            >
              <ArrowRight />
            </button>
          </div>
          <p className="px-5 py-4 text-center text-sm text-white/75">{current.alt}</p>
        </div>
      )}
    </>
  );
}
