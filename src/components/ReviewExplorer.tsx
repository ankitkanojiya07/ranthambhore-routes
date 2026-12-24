"use client";

import { useState } from "react";
import type { Testimonial } from "@/data/reviews";

// Topics are found by matching words in each review, so nothing is added to what the guest wrote.
const topics: [label: string, words: RegExp][] = [
  ["Planning", /plan|itinerar|booking|arrang|organis/i],
  ["Safari & guides", /safari|guide|wildlife|tiger|photograph/i],
  ["Stay", /hotel|stay|accommodation|check-in/i],
  ["Communication", /communicat|question|prompt|confirm|answer/i],
  ["Local knowledge", /local|recommend|guidance/i],
];

/** Guest reviews that can be filtered by what they talk about. */
export function ReviewExplorer({ reviews }: { reviews: Testimonial[] }) {
  const [topic, setTopic] = useState<string | null>(null);
  const tagged = reviews.map((r) => ({ ...r, tags: topics.filter(([, w]) => w.test(r.quote)).map(([l]) => l) }));
  const shown = topic ? tagged.filter((r) => r.tags.includes(topic)) : tagged;
  const chip = (on: boolean) =>
    `border px-4 py-2 text-[0.72rem] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
      on ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-brand-ink"
    }`;

  return (
    <div>
      <div role="group" aria-label="Filter reviews by topic" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={topic === null} onClick={() => setTopic(null)} className={chip(topic === null)}>
          All · {tagged.length}
        </button>
        {topics.map(([label]) => (
          <button key={label} type="button" aria-pressed={topic === label} onClick={() => setTopic(label)} className={chip(topic === label)}>
            {label} · {tagged.filter((r) => r.tags.includes(label)).length}
          </button>
        ))}
      </div>
      <ul aria-live="polite" className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {shown.map((r) => (
          <li key={r.name} className="flex flex-col bg-paper p-7 md:p-8">
            <blockquote className="flex-1 font-display text-[1.35rem] leading-snug font-light">“{r.quote}”</blockquote>
            <p className="mt-6 text-[0.72rem] tracking-[0.2em] uppercase">
              {r.name}
              <span className="text-muted">
                {" "}
                · {r.role} · {r.country}
              </span>
            </p>
            {r.tags.length > 0 && (
              <p className="mt-2 text-[0.68rem] tracking-[0.14em] text-brand-ink uppercase">Mentions {r.tags.join(" · ").toLowerCase()}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
