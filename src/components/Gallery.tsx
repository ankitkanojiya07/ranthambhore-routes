"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Photo } from "@/data/photos";
import { ArrowRight, Cross } from "./icons";

/** Masonry-style photo grid with a keyboard-friendly lightbox. */
export function Gallery({ items, columns = "columns-2 md:columns-4 xl:columns-5" }: { items: Photo[]; columns?: string }) {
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
      <ul className={`${columns} gap-3 md:gap-4`}>
        {items.map((p, i) => (
          <li key={p.src} className="mb-3 break-inside-avoid md:mb-4">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full overflow-hidden bg-sand"
              aria-label={`Open photo: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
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
