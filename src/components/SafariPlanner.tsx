"use client";

import { useRef, useState } from "react";
import { monthNames, seasonOfMonth } from "@/data/seasons";
import { whatsappLink } from "@/data/site";
import { ChevronDown, WhatsApp } from "./icons";
import { PlannerEnquiry } from "./PlannerEnquiry";

const guestOptions = ["1", "2", "3", "4", "5", "6", "7 or more"];
// Short labels keep the bar to one line of fields on a phone; the WhatsApp message spells them out.
const safariOptions = [
  { label: "Private jeep", full: "Jeep safari — private" },
  { label: "Shared jeep", full: "Jeep safari — shared" },
  { label: "Canter", full: "Canter safari" },
  { label: "Chambal boat", full: "Chambal boat safari" },
  { label: "Not sure yet", full: "Not sure yet — please advise" },
];

const selectClass =
  "w-full cursor-pointer appearance-none truncate bg-transparent pr-4 font-display text-[1.05rem] leading-tight text-ink focus:outline-none sm:text-[1.2rem] xl:pr-6 xl:text-[1.3rem]";

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="relative px-3 py-2 focus-within:bg-cream sm:px-4 sm:py-2.5 xl:px-5 xl:py-3.5">
      <label htmlFor={id} className="block text-[0.58rem] font-medium tracking-[0.18em] text-brand-ink uppercase sm:text-[0.62rem] sm:tracking-[0.2em]">
        {label}
      </label>
      {children}
      <ChevronDown
        aria-hidden
        width={13}
        height={13}
        className="pointer-events-none absolute right-2 bottom-2.5 text-brand-ink sm:right-3 sm:bottom-3.5 xl:bottom-4 [&_path]:[stroke-width:2.25]"
      />
    </div>
  );
}

/**
 * Trip planner bar for the home hero: month, guests and safari type, then one tap to
 * WhatsApp with the choices already written out.
 */
export function SafariPlanner({ form = false }: { form?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [month, setMonth] = useState("");
  const [guests, setGuests] = useState("2");
  const [safari, setSafari] = useState(safariOptions[0].label);

  const season = month === "" ? undefined : seasonOfMonth(Number(month));
  const choice = {
    month: month === "" ? "Flexible" : monthNames[Number(month)],
    guests,
    safari: safariOptions.find((s) => s.label === safari)?.full ?? safari,
  };
  const message = [
    "Hello Ranthambore Routes, I would like to check safari availability.",
    `Month: ${choice.month}`,
    `Guests: ${choice.guests}`,
    `Safari: ${choice.safari}`,
  ].join("\n");
  const buttonClass = "btn btn-brand col-span-3 !min-h-11 !py-2 xl:col-span-1 xl:h-full xl:!min-h-14 xl:!px-7";

  return (
    <div className="w-full md:w-[30rem] xl:w-[48rem]">
      <form
        aria-label="Plan your safari"
        onSubmit={(e) => e.preventDefault()}
        className="grid grid-cols-[1fr_0.62fr_1.12fr] gap-px bg-line text-ink shadow-[0_24px_60px_-24px_rgb(0_0_0/0.6)] xl:grid-cols-[1fr_0.62fr_1.12fr_auto]"
      >
        <div className="min-w-0 bg-paper">
          <Field id="plan-month" label="When">
            <select id="plan-month" value={month} onChange={(e) => setMonth(e.target.value)} className={selectClass}>
              <option value="">Flexible</option>
              {monthNames.map((m, i) => (
                <option key={m} value={i}>
                  {m}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="min-w-0 bg-paper">
          <Field id="plan-guests" label="Guests">
            <select id="plan-guests" value={guests} onChange={(e) => setGuests(e.target.value)} className={selectClass}>
              {guestOptions.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </Field>
        </div>
        <div className="min-w-0 bg-paper">
          <Field id="plan-safari" label="Safari">
            <select id="plan-safari" value={safari} onChange={(e) => setSafari(e.target.value)} className={selectClass}>
              {safariOptions.map((s) => (
                <option key={s.label}>{s.label}</option>
              ))}
            </select>
          </Field>
        </div>
        {form ? (
          <button type="button" onClick={() => dialog.current?.showModal()} className={buttonClass}>
            Check availability
          </button>
        ) : (
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={buttonClass}>
            <WhatsApp width={17} height={17} /> Check availability
          </a>
        )}
      </form>
      {form && <PlannerEnquiry ref={dialog} choice={choice} whatsapp={whatsappLink(message)} />}
      {/* What the chosen month is like; the line keeps its height so the bar doesn't jump */}
      <p aria-live="polite" className="text-shadow-soft mt-2.5 min-h-4 text-[0.62rem] tracking-[0.14em] sm:text-[0.72rem] sm:tracking-[0.16em] text-white/90 uppercase">
        {season
          ? `${monthNames[Number(month)]} · ${season.weather} · ${season.id === "monsoon" ? "Limited safari access" : `Best for ${season.bestFor.toLowerCase()}`}`
          : "Tell us when — we reply with permits, vehicles and a quote"}
      </p>
    </div>
  );
}
