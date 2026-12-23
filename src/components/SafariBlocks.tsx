import Image from "next/image";
import Link from "next/link";
import { art } from "@/data/photos";
import type { Point, SafariOption } from "@/data/safaris";
import { whatsappLink } from "@/data/site";
import { Img } from "./Img";
import { ArrowRight, Check, WhatsApp } from "./icons";
import type { PhotoId } from "@/data/photos";

export function NumberedCards({ title, items, intro }: { title: string; items: Point[]; intro?: string }) {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <h2 className="max-w-3xl font-display text-title">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
        <ol className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2">
          {items.map((it, i) => (
            <li key={it.title} className="relative bg-paper p-8 md:p-11">
              <span className="font-display text-4xl leading-none font-light text-brand-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-[1.7rem] leading-tight">{it.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{it.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Timeline({ title, items, intro, photo }: { title: string; items: Point[]; intro?: string; photo?: PhotoId }) {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div>
          <p className="eyebrow">How your safari unfolds</p>
          <h2 className="mt-4 font-display text-title">{title}</h2>
          {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
          {photo && (
            <div className="relative mt-12 hidden aspect-[4/3] overflow-hidden lg:block">
              <Img photo={photo} fill sizes="35vw" />
            </div>
          )}
        </div>
        <ol className="relative border-l border-brand">
          {items.map((it, i) => (
            <li key={it.title} className="relative pb-12 pl-10 last:pb-0">
              <span className="absolute top-0 -left-[1.1rem] grid size-9 place-items-center rounded-full border border-brand bg-cream font-display text-lg text-brand-ink">
                {i + 1}
              </span>
              <h3 className="font-display text-[1.75rem] leading-tight">{it.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{it.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function OptionCompare({ options, heading }: { options: SafariOption[]; heading: string }) {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <p className="eyebrow">Private or shared</p>
        <h2 className="mt-4 max-w-3xl font-display text-title">{heading}</h2>
        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {options.map((o) => (
            <article
              key={o.kind}
              className={`flex flex-col p-8 md:p-12 ${o.kind === "private" ? "bg-sand" : "border border-line bg-paper"}`}
            >
              <p className="eyebrow">{o.kind === "private" ? "Exclusive" : "Economical"}</p>
              <h3 className="mt-3 font-display text-[2.4rem] leading-tight">{o.title}</h3>
              <p className="mt-3 text-lg text-muted">{o.summary}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {o.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check width={18} height={18} className="mt-1 shrink-0 text-brand-ink" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className={`mt-8 border-t pt-6 ${o.kind === "private" ? "border-brand" : "border-line"}`}>
                <p className="text-[0.68rem] tracking-[0.2em] text-brand-ink uppercase">Best for</p>
                <p className="mt-1 font-display text-xl">{o.bestFor}</p>
              </div>
              <Link href={o.href} className={`btn mt-10 self-start ${o.kind === "private" ? "btn-dark" : "btn-ghost-dark"}`}>
                Know more <ArrowRight width={16} height={16} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SideEnquiry({ photo, label }: { photo: PhotoId; label: string }) {
  return (
    <div className="sticky top-28 overflow-hidden border border-line bg-cream">
      <div className="relative aspect-[16/10]">
        <Img photo={photo} fill sizes="(min-width: 1024px) 30vw, 100vw" />
      </div>
      <div className="p-7">
        <p className="eyebrow">Plan with us</p>
        <p className="mt-3 font-display text-[1.75rem] leading-tight">Book your {label}</p>
        <p className="mt-3 text-[0.95rem] text-muted">
          Permits are limited and issued by the Forest Department — tell us your dates and we’ll arrange the rest.
        </p>
        <div className="mt-6 grid gap-3">
          <Link href="/contact#enquire" className="btn btn-brand">
            Enquire now
          </Link>
          <a href={whatsappLink(`Hello Ranthambore Routes, I would like to book a ${label}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
            <WhatsApp width={18} height={18} /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export function ArtFigure({ which }: { which: keyof typeof art }) {
  const a = art[which];
  return <Image src={a.src} alt={a.alt} width={a.width} height={a.height} sizes="(min-width: 1024px) 40vw, 90vw" className="h-auto w-full" />;
}
