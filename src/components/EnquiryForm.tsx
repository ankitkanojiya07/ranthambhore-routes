"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { WhatsApp } from "./icons";

type Status = "idle" | "sending" | "sent" | "fallback";

const field =
  "w-full border border-line bg-white px-4 py-3 text-[0.98rem] text-ink placeholder:text-muted/70 transition-colors focus:border-brand-ink focus:outline-none";
const label = "mb-1.5 block text-[0.72rem] font-medium tracking-[0.16em] text-muted uppercase";

function summarise(data: Record<string, string>) {
  return [
    `Hello Ranthambore Routes, I would like to plan a trip.`,
    data.interest && `Interested in: ${data.interest}`,
    `Name: ${data.name}`,
    data.email && `Email: ${data.email}`,
    data.phone && `Phone: ${data.phone}`,
    data.nationality && `Nationality: ${data.nationality}`,
    data.people && `People travelling: ${data.people}`,
    data.date && `Date of travel: ${data.date}`,
    data.message && `Message: ${data.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function EnquiryForm({ interest, compact = false }: { interest?: string; compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (!data.name?.trim() || (!data.email?.trim() && !data.phone?.trim())) {
      setError("Please add your name and an email address or phone number so we can reply.");
      return;
    }
    setSummary(summarise(data));
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        // Lead for Google Analytics: topic and page only — never the visitor's personal details.
        track("generate_lead", {
          form_name: "enquiry",
          interest: data.interest || "General",
          traveller_type: data.nationality || undefined,
          page_path: location.pathname,
        });
      } else {
        setStatus("fallback");
      }
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-line bg-paper p-8 text-ink" role="status">
        <p className="eyebrow">Enquiry received</p>
        <h3 className="mt-3 font-display text-3xl">Thank you — we’ll be in touch shortly.</h3>
        <p className="mt-3 text-muted">
          A Ranthambore Routes expert will reply with ideas and a quote. For anything urgent, message us on WhatsApp.
        </p>
        <a href={whatsappLink(summary)} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6">
          <WhatsApp /> Continue on WhatsApp
        </a>
      </div>
    );
  }

  if (status === "fallback") {
    return (
      <div className="border border-line bg-paper p-8 text-ink" role="alert">
        <p className="eyebrow">Almost there</p>
        <h3 className="mt-3 font-display text-3xl">Send your enquiry on WhatsApp</h3>
        <p className="mt-3 text-muted">
          We couldn’t send the form just now. Your details are ready to go — tap below to send them to our team on WhatsApp.
        </p>
        <a href={whatsappLink(summary)} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6">
          <WhatsApp /> Send on WhatsApp
        </a>
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 block text-sm text-muted underline underline-offset-4">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 text-ink sm:grid-cols-2" noValidate>
      {interest && <input type="hidden" name="interest" value={interest} />}
      {/* Spam trap: real visitors never see or fill this. */}
      <div className="hidden" aria-hidden>
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="eq-name" className={label}>Full name</label>
        <input id="eq-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="eq-email" className={label}>Email</label>
        <input id="eq-email" name="email" type="email" autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="eq-phone" className={label}>Phone number</label>
        <input id="eq-phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={label}>Nationality</legend>
        <div className="flex gap-3">
          {["Indian", "Foreigner"].map((n) => (
            <label
              key={n}
              className="flex flex-1 cursor-pointer items-center gap-3 border border-line bg-white px-4 py-3 has-[:checked]:border-brand-ink has-[:checked]:bg-cream"
            >
              <input type="radio" name="nationality" value={n} className="accent-[var(--color-brand-ink)]" />
              {n}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="eq-people" className={label}>People travelling</label>
        <input id="eq-people" name="people" type="number" min={1} inputMode="numeric" className={field} />
      </div>
      <div>
        <label htmlFor="eq-date" className={label}>Date of travel</label>
        <input id="eq-date" name="date" type="date" className={field} />
      </div>
      {!compact && (
        <div className="sm:col-span-2">
          <label htmlFor="eq-message" className={label}>Your message</label>
          <textarea
            id="eq-message"
            name="message"
            rows={4}
            placeholder="Safari type, hotel preference, places you’d like to combine…"
            className={field}
          />
        </div>
      )}
      {error && (
        <p className="text-sm text-red-700 sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-dark" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-ink">
          <WhatsApp width={18} height={18} /> or chat on WhatsApp
        </a>
      </div>
      <p className="text-xs leading-relaxed text-muted sm:col-span-2">
        We use your details only to reply to your enquiry and plan your trip. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
