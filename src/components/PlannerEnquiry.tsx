"use client";

import { useState, type FormEvent, type Ref } from "react";
import { track } from "@/lib/analytics";
import { Cross, WhatsApp } from "./icons";

type Status = "idle" | "sending" | "sent" | "failed";
const field =
  "w-full border border-line bg-white px-4 py-3 text-[0.98rem] text-ink placeholder:text-muted/70 focus:border-brand-ink focus:outline-none";
const label = "mb-1.5 block text-[0.68rem] font-medium tracking-[0.16em] text-muted uppercase";

/**
 * The second step of the home-page planner: a small dialog that takes a name and a way to
 * reply, and sends the enquiry without leaving the page. WhatsApp stays one tap away.
 */
export function PlannerEnquiry({
  ref,
  choice,
  whatsapp,
}: {
  ref: Ref<HTMLDialogElement>;
  choice: { month: string; guests: string; safari: string };
  whatsapp: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    if (!data.name?.trim() || (!data.email?.trim() && !data.phone?.trim())) {
      setError("Please add your name and a phone number or email so we can reply.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, interest: choice.safari, people: choice.guests, date: choice.month }),
      });
      setStatus(res.ok ? "sent" : "failed");
      if (res.ok) track("generate_lead", { form_name: "planner", interest: choice.safari, page_path: location.pathname });
    } catch {
      setStatus("failed");
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="planner-title"
      onClose={() => setStatus((s) => (s === "sending" ? s : "idle"))}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] bg-paper p-0 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] backdrop:bg-[rgb(20_17_14/0.6)]"
    >
      <div className="relative p-7 sm:p-9">
        <form method="dialog">
          <button aria-label="Close" className="absolute top-3 right-3 grid size-11 place-items-center text-muted hover:text-ink">
            <Cross width={22} height={22} />
          </button>
        </form>
        <p className="text-[0.72rem] font-medium tracking-[0.24em] text-brand-ink uppercase">Check availability</p>

        {status === "sent" ? (
          <div role="status">
            <h2 id="planner-title" className="mt-3 font-display text-3xl">
              Thank you — we’ll be in touch shortly.
            </h2>
            <p className="mt-3 text-muted">We will check permits for your dates and reply with the options and a quote.</p>
          </div>
        ) : (
          <>
            <h2 id="planner-title" className="mt-3 font-display text-3xl leading-tight">
              Where shall we send the options?
            </h2>
            <dl className="mt-6 grid grid-cols-3 gap-px border border-line bg-line text-center">
              {[
                ["When", choice.month],
                ["Guests", choice.guests],
                ["Safari", choice.safari.replace(" — ", ", ")],
              ].map(([k, v]) => (
                <div key={k} className="bg-cream px-2 py-3">
                  <dt className="text-[0.6rem] tracking-[0.18em] text-brand-ink uppercase">{k}</dt>
                  <dd className="mt-0.5 font-display text-[1.05rem] leading-tight">{v}</dd>
                </div>
              ))}
            </dl>
            <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-4">
              <div className="hidden" aria-hidden>
                <input type="text" name="company" tabIndex={-1} autoComplete="off" />
              </div>
              <div>
                <label htmlFor="pe-name" className={label}>
                  Full name
                </label>
                <input id="pe-name" name="name" autoComplete="name" className={field} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pe-phone" className={label}>
                    Phone / WhatsApp
                  </label>
                  <input id="pe-phone" name="phone" type="tel" autoComplete="tel" className={field} />
                </div>
                <div>
                  <label htmlFor="pe-email" className={label}>
                    Email
                  </label>
                  <input id="pe-email" name="email" type="email" autoComplete="email" className={field} />
                </div>
              </div>
              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}
              {status === "failed" && (
                <p role="alert" className="text-sm text-red-700">
                  We couldn’t send the form just now. Please send your request on WhatsApp instead.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <button type="submit" className="btn btn-dark" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send request"}
                </button>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-ink">
                  <WhatsApp width={18} height={18} /> or ask on WhatsApp
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
