"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { monthNames, seasonOfMonth, seasons } from "@/data/seasons";
import { whatsappLink } from "@/data/site";
import { ArrowRight } from "./icons";
import { Img } from "./Img";

// Months in season order: the safari season opens in October.
const monthOrder = [9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8];
const span: Record<number, string> = { 1: "lg:col-span-1", 3: "lg:col-span-3", 5: "lg:col-span-5" };

const noop = () => () => {};

/** The year in Ranthambore: pick a season to see its weather, what it is best for, and a photo. */
export function SeasonCalendar() {
  const [selected, setSelected] = useState("dry");
  // The visitor's current month, known only in the browser (-1 while the page is prerendered).
  const thisMonth = useSyncExternalStore(
    noop,
    () => new Date().getMonth(),
    () => -1,
  );
  const season = seasons.find((s) => s.id === selected)!;

  return (
    <div>
      {/* Seasons: each button is as wide as the months it covers */}
      <div role="tablist" aria-label="Seasons" className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-12">
        {seasons.map((s) => {
          const on = s.id === selected;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`season-tab-${s.id}`}
              aria-selected={on}
              aria-controls="season-panel"
              onClick={() => setSelected(s.id)}
              className={`relative px-4 pt-6 pb-5 text-left transition-colors duration-300 ${span[s.months.length]} ${
                on ? "bg-cream" : "bg-paper hover:bg-cream/60"
              }`}
            >
              <span
                aria-hidden
                className={`absolute inset-x-0 top-0 transition-[height] duration-300 ${on ? "h-1.5" : "h-1"}`}
                style={{ background: s.colour }}
              />
              <span className="block text-[0.62rem] font-medium tracking-[0.18em] whitespace-nowrap text-brand-ink uppercase">
                <span className="sm:hidden">{s.short}</span>
                <span className="hidden sm:inline">{s.label.replace(" – ", "–")}</span>
              </span>
              <span className="mt-1 block font-display text-[1.35rem] leading-tight">{s.weather}</span>
            </button>
          );
        })}
      </div>

      {/* Month ruler */}
      <ol aria-hidden className="grid grid-cols-12 border-x border-b border-line">
        {monthOrder.map((m) => {
          const s = seasonOfMonth(m)!;
          const on = s.id === selected;
          return (
            <li key={m} className="border-l border-line first:border-l-0">
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setSelected(s.id)}
                className={`flex w-full flex-col items-center gap-1 py-2.5 text-[0.62rem] tracking-[0.14em] uppercase transition-colors ${
                  on ? "text-ink" : "text-muted/70 hover:text-ink"
                }`}
              >
                <span className="sm:hidden">{monthNames[m][0]}</span>
                <span className="hidden sm:inline">{monthNames[m].slice(0, 3)}</span>
                <span className={`size-1 rounded-full ${m === thisMonth ? "bg-brand-ink" : "bg-transparent"}`} />
              </button>
            </li>
          );
        })}
      </ol>
      {thisMonth >= 0 && (
        <p className="mt-3 flex items-center gap-2 text-[0.68rem] tracking-[0.16em] text-muted uppercase">
          <span aria-hidden className="size-1 rounded-full bg-brand-ink" /> This month
        </p>
      )}

      {/* The chosen season */}
      <div
        id="season-panel"
        role="tabpanel"
        aria-labelledby={`season-tab-${season.id}`}
        className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20"
      >
        <div key={season.id} className="rise-in relative aspect-[3/2] overflow-hidden bg-sand">
          <Img photo={season.photo} fill sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div>
          <p className="eyebrow">{season.label}</p>
          <h3 className="mt-3 font-display text-title">
            Best for <em>{season.bestFor.toLowerCase()}</em>
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-muted">{season.text}</p>
          <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
            {[
              ["Weather", season.weather],
              ["Safaris", season.safaris],
            ].map(([k, v]) => (
              <div key={k} className="bg-paper px-5 py-4">
                <dt className="text-[0.62rem] tracking-[0.2em] text-brand-ink uppercase">{k}</dt>
                <dd className="mt-1 font-display text-[1.3rem] leading-tight">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={whatsappLink(`Hello Ranthambore Routes, I would like to plan a safari for ${season.label}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark"
            >
              Plan for {season.label.replace(" – ", "–")}
            </a>
            <Link href="/plan/best-time-to-visit" className="link-arrow">
              Season guide <ArrowRight width={15} height={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
