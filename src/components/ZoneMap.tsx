"use client";

import Link from "next/link";
import { useState } from "react";
import { whatsappLink } from "@/data/site";
import { zoneOfNumber } from "@/data/zones";
import { ArrowRight, WhatsApp } from "./icons";

/*
 * An illustrative sketch of the safari zones, not a survey map: zones 1–5 fan out from the
 * park entrance, zones 6–10 sit around the edge. Shapes are generated so the page carries
 * no image file; positions are approximate and meant to be corrected by the local team.
 */

const HUB = { x: 300, y: 170 };
const rad = (deg: number) => (deg * Math.PI) / 180;
const n = (v: number) => v.toFixed(1);
const xy = (r: number, deg: number, c = HUB): [number, number] => [c.x + r * Math.cos(rad(deg)), c.y + r * Math.sin(rad(deg))];
const pt = (r: number, deg: number, c = HUB) => xy(r, deg, c).map(n).join(" ");

// Uneven outer edge, so the fan reads as hand-drawn country and not a pie chart.
const edge = (deg: number) => 358 + 16 * Math.sin(rad(deg * 5.3)) + 9 * Math.sin(rad(deg * 11 + 40));

function wedge(from: number, to: number) {
  const outer: string[] = [];
  for (let d = from; d <= to + 0.01; d += 1) outer.push(pt(edge(d), d));
  const inner: string[] = [];
  for (let d = to; d >= from - 0.01; d -= 2) inner.push(pt(62, d));
  return `M${outer.join("L")}L${inner.join("L")}Z`;
}

function blob(cx: number, cy: number, r: number, seed: number) {
  const pts: string[] = [];
  for (let t = 0; t < 360; t += 6) {
    const rr = r * (1 + 0.11 * Math.sin(rad(3 * t + seed * 50)) + 0.06 * Math.sin(rad(5 * t + seed * 95)));
    pts.push(pt(rr, t, { x: cx, y: cy }));
  }
  return `M${pts.join("L")}Z`;
}

// Zone 5 lies to the east of the entrance, zone 1 to the south-west.
const fan = [5, 4, 3, 2, 1].map((num, i) => {
  const from = 1 + i * 18.4;
  const to = from + 16.8;
  return { num, d: wedge(from, to), label: xy(292, (from + to) / 2) };
});

const outer = [
  { num: 6, x: 196, y: 84, r: 40 },
  { num: 7, x: 92, y: 186, r: 40 },
  { num: 8, x: 168, y: 300, r: 42 },
  { num: 10, x: 88, y: 424, r: 42 },
  { num: 9, x: 200, y: 520, r: 40 },
].map((z, i) => ({ ...z, d: blob(z.x, z.y, z.r, i + 1) }));

const contours = [1, 2, 3, 4, 5, 6, 7].map((k) => blob(430, 330, 62 * k, k));

const lakes = [
  { name: "Padam Talao", at: xy(150, 45.5), r: 15, seed: 3 },
  { name: "Rajbagh", at: xy(210, 47), r: 13, seed: 5 },
  { name: "Malik Talao", at: xy(212, 28), r: 12, seed: 8 },
];
const fort = xy(118, 66);

export function ZoneMap() {
  const [active, setActive] = useState(3);
  const zone = zoneOfNumber(active);
  const isOn = (num: number) => zone.numbers.includes(num);

  const shape = (num: number) =>
    `cursor-pointer transition-[fill,stroke] duration-300 ${
      isOn(num) ? "fill-brand stroke-brand" : "fill-white/[0.05] stroke-brand-light/45 hover:fill-white/[0.14]"
    }`;
  const numeral = (num: number) => `pointer-events-none transition-[fill] duration-300 ${isOn(num) ? "fill-ink" : "fill-white/85"}`;

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
      <div>
        <svg viewBox="0 0 720 590" className="block h-auto w-full" aria-hidden>
          <g className="fill-none stroke-white/[0.07]" strokeWidth={1}>
            {contours.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          {/* Zones 6–10 */}
          {outer.map((z) => (
            <g key={z.num} onClick={() => setActive(z.num)}>
              <path d={z.d} strokeWidth={1} strokeDasharray="3 4" className={shape(z.num)} />
              <text
                x={z.x}
                y={z.y + 11}
                textAnchor="middle"
                fontSize={34}
                style={{ fontFamily: "var(--font-display)" }}
                className={numeral(z.num)}
              >
                {z.num}
              </text>
            </g>
          ))}

          {/* Zones 1–5 */}
          {fan.map((z) => (
            <g key={z.num} onClick={() => setActive(z.num)}>
              <path d={z.d} strokeWidth={1} strokeLinejoin="round" className={shape(z.num)} />
              <text
                x={z.label[0]}
                y={z.label[1] + 15}
                textAnchor="middle"
                fontSize={46}
                style={{ fontFamily: "var(--font-display)" }}
                className={numeral(z.num)}
              >
                {z.num}
              </text>
            </g>
          ))}

          {/* Lakes */}
          <g className="pointer-events-none">
            {lakes.map((l) => (
              <g key={l.name}>
                <path d={blob(l.at[0], l.at[1], l.r, l.seed)} className="fill-[#8fb0ae] stroke-forest" strokeWidth={1.5} />
                <text
                  x={l.at[0]}
                  y={l.at[1] + l.r + 13}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontStyle="italic"
                  style={{ fontFamily: "var(--font-display)", paintOrder: "stroke" }}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  className={`max-sm:hidden transition-[fill,stroke] duration-300 ${isOn(l.name === "Malik Talao" ? 4 : 3) ? "fill-ink stroke-brand" : "fill-white stroke-forest"}`}
                >
                  {l.name}
                </text>
              </g>
            ))}
          </g>

          {/* The fort */}
          <g className="pointer-events-none" transform={`translate(${n(fort[0])} ${n(fort[1])})`}>
            <path d="M-11 7V-5h4v3h4v-3h6v3h4v-3h4V7Z" className="fill-brand-light stroke-forest" strokeWidth={1.5} />
            <text
              y={21}
              textAnchor="middle"
              fontSize={12.5}
              fontStyle="italic"
              style={{ fontFamily: "var(--font-display)", paintOrder: "stroke" }}
              strokeWidth={2.5}
              strokeLinejoin="round"
              className={`max-sm:hidden transition-[fill,stroke] duration-300 ${isOn(2) ? "fill-ink stroke-brand" : "fill-white stroke-forest"}`}
            >
              Fort
            </text>
          </g>

          {/* Park entrance and the town */}
          <g className="pointer-events-none">
            <circle cx={HUB.x} cy={HUB.y} r={5} className="fill-ochre" />
            <circle cx={HUB.x} cy={HUB.y} r={11} className="fill-none stroke-ochre/60" />
            <text x={HUB.x + 20} y={HUB.y - 14} fontSize={10} letterSpacing={2} className="fill-white/75 uppercase">
              Park entrance
            </text>
            <path d="M36 44h7v7h-7z" className="fill-white/70" />
            <text x={52} y={51.5} fontSize={10} letterSpacing={2} className="fill-white/75 uppercase">
              Sawai Madhopur
            </text>
            <path d={`M52 62C120 92 220 120 ${HUB.x - 14} ${HUB.y - 4}`} className="fill-none stroke-white/30" strokeDasharray="2 5" />
          </g>

          {/* North */}
          <g className="pointer-events-none" transform="translate(672 54)">
            <path d="M0 -20L6 6L0 1L-6 6Z" className="fill-brand-light" />
            <text y={24} textAnchor="middle" fontSize={11} letterSpacing={2} className="fill-white/75">
              N
            </text>
          </g>
        </svg>
        <p className="mt-2 text-[0.68rem] tracking-[0.16em] text-white/55 uppercase">Illustrative sketch · not to scale</p>
      </div>

      <div>
        <div role="group" aria-label="Choose a zone" className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <button
              key={num}
              type="button"
              aria-pressed={num === active}
              aria-label={`Zone ${num}`}
              onClick={() => setActive(num)}
              className={`grid size-11 place-items-center border font-display text-xl transition-colors duration-300 ${
                isOn(num) ? "border-brand bg-brand text-ink" : "border-white/25 text-white hover:border-brand-light hover:text-brand-light"
              }`}
            >
              {num}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mt-10">
          <p className="eyebrow">{zone.group}</p>
          <h3 className="mt-3 font-display text-title font-light">{zone.title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-white/85">{zone.note}</p>
          {zone.areas.length > 0 && (
            <>
              <p className="mt-8 text-[0.62rem] tracking-[0.2em] text-brand-light uppercase">Areas on this route</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {zone.areas.map((a) => (
                  <li key={a} className="border border-white/20 px-3 py-1.5 text-[0.9rem] leading-tight text-white/90">
                    {a}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={whatsappLink(`Hello Ranthambore Routes, I would like to ask about a safari in ${zone.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-brand"
          >
            <WhatsApp width={17} height={17} /> Ask about {zone.title}
          </a>
          <Link href="/plan/safari-zones" className="link-arrow">
            Zones guide <ArrowRight width={15} height={15} />
          </Link>
        </div>
        <p className="mt-8 max-w-md text-sm leading-relaxed text-white/60">
          Zones are allocated through the forest department’s permit system, and no zone can guarantee a sighting — animals move freely
          through the whole park.
        </p>
      </div>
    </div>
  );
}
