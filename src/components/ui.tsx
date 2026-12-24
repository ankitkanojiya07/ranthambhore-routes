import Link from "next/link";
import type { ReactNode } from "react";
import { photos, type Photo, type PhotoId } from "@/data/photos";
import { site } from "@/data/site";
import type { Faq } from "@/data/faqs";
import { Img } from "./Img";
import { ArrowRight } from "./icons";

export type Crumb = { label: string; href: string };

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ items, light = true }: { items: Crumb[]; light?: boolean }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-x-2.5 text-[0.68rem] tracking-[0.22em] uppercase ${light ? "text-white/75" : "text-muted"}`}>
          {all.map((c, i) => (
            <li key={`${i}-${c.href}`} className="flex items-center gap-2.5">
              {i > 0 && (
                <span aria-hidden className={`h-px w-3 ${light ? "bg-white/50" : "bg-brand"}`} />
              )}
              {i < all.length - 1 ? (
                <Link href={c.href} className={light ? "hover:text-white" : "hover:text-ink"}>
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className={light ? "text-white" : "text-ink"}>
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
    </>
  );
}

/** Full-bleed photo hero used at the top of every page. */
export function PageHero({
  photo,
  title,
  kicker,
  lede,
  crumbs,
  children,
  size = "md",
  position,
}: {
  photo: Photo | PhotoId;
  title: ReactNode;
  kicker?: string;
  lede?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  size?: "sm" | "md" | "lg";
  position?: string;
}) {
  const h = size === "lg" ? "min-h-[92svh]" : size === "md" ? "min-h-[72svh] md:min-h-[80svh]" : "min-h-[58svh] md:min-h-[64svh]";
  return (
    <section className={`on-dark relative isolate flex ${h} items-end overflow-hidden bg-ink text-white`}>
      <Img photo={photo} fill priority sizes="100vw" className="-z-20" position={position} />
      <div className="absolute inset-0 -z-10 photo-shade" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 photo-shade-top" />
      <div className="container-x text-shadow-soft rise-in pt-36 pb-14 md:pb-20">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {kicker && <p className="eyebrow mt-8">{kicker}</p>}
        <h1 className="mt-4 max-w-4xl font-display text-display font-light">{title}</h1>
        {lede && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">{lede}</div>}
        {children && <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">{children}</div>}
      </div>
    </section>
  );
}

/** Compact hero for pages without a photo (e.g. Terms). Dark so the transparent header stays readable. */
export function PlainHero({ title, kicker, lede, crumbs }: { title: string; kicker?: string; lede?: string; crumbs?: Crumb[] }) {
  return (
    <section className="on-dark bg-ink text-white">
      <div className="container-x pt-40 pb-16">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {kicker && <p className="eyebrow mt-8">{kicker}</p>}
        <h1 className="mt-4 font-display text-title font-light">{title}</h1>
        {lede && <p className="mt-5 max-w-2xl text-white/75">{lede}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  action,
  className = "",
  singleLine = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
  /** Keep the title on one line on laptop/desktop widths (it still wraps on small screens). */
  singleLine?: boolean;
}) {
  if (align === "center") {
    return (
      <div className={`mx-auto max-w-3xl text-center ${className}`}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-4 font-display text-title">{title}</h2>
        {text && <div className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">{text}</div>}
        {action && <div className="mt-8">{action}</div>}
      </div>
    );
  }
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12 ${className}`}>
      <div className={singleLine ? "min-w-0" : "max-w-2xl"}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className={`mt-4 font-display text-title ${singleLine ? "lg:whitespace-nowrap" : ""}`}>{title}</h2>
        {text && <div className={`mt-5 text-lg leading-relaxed text-muted ${singleLine ? "max-w-2xl" : ""}`}>{text}</div>}
      </div>
      {action && <div className="shrink-0 md:pb-2">{action}</div>}
    </div>
  );
}

/** A person's initials inside a sand double ring. The site shows people this way instead of photographs. */
export function Monogram({ name, className = "size-28 text-4xl", light = false }: { name: string; className?: string; light?: boolean }) {
  const letters = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <div
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full border font-display font-light outline-1 outline-offset-[6px] outline-solid ${
        light ? "border-brand bg-cream text-brand-ink outline-brand/40" : "border-brand-light/50 bg-umber text-brand-light outline-brand-light/20"
      } ${className}`}
    >
      <span className="leading-none">{letters}</span>
    </div>
  );
}

/** "View all" link placed under a row of cards. `light` is for dark sections. */
export function ViewAll({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <div className="mt-12">
      <Link href={href} className={`link-arrow ${light ? "on-dark" : ""}`}>
        {children} <ArrowRight width={15} height={15} />
      </Link>
    </div>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-arrow ${className}`}>
      {children} <ArrowRight width={15} height={15} />
    </Link>
  );
}

/**
 * The one card used across the site: an unframed photo with the text set beneath it
 * (small label, serif title, one line of text, and a link pinned to the bottom so a row lines up).
 */
export function Card({
  href,
  photo,
  title,
  meta,
  text,
  cta = "Explore",
  aspect = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  position,
}: {
  href: string;
  photo: Photo | PhotoId;
  title: string;
  meta?: string;
  text?: string;
  cta?: string;
  aspect?: string;
  sizes?: string;
  /** Focal point (CSS object-position) for tall photos cropped to landscape. */
  position?: string;
}) {
  return (
    <Link href={href} className="card group flex h-full flex-col text-ink">
      <div className={`img-zoom relative overflow-hidden bg-sand ${aspect}`}>
        <Img photo={photo} fill sizes={sizes} position={position} />
      </div>
      <div className="flex flex-1 flex-col pt-6">
        {meta && <p className="eyebrow">{meta}</p>}
        <h3 className={`font-display text-[1.75rem] leading-[1.12] ${meta ? "mt-2.5" : ""}`}>
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
            {title}
          </span>
        </h3>
        {text && <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{text}</p>}
        <span className="mt-auto pt-6">
          <span className="link-arrow">
            {cta} <ArrowRight width={15} height={15} />
          </span>
        </span>
      </div>
    </Link>
  );
}

/** Text-only link row used for compact lists. */
export function LinkTile({ href, title, text }: { href: string; title: string; text?: string }) {
  return (
    <Link
      href={href}
      className="group flex items-start justify-between gap-6 border-t border-line py-7 transition-colors hover:border-brand-ink"
    >
      <div>
        <h3 className="font-display text-[1.75rem] leading-tight transition-colors group-hover:text-brand-ink">{title}</h3>
        {text && <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{text}</p>}
      </div>
      <ArrowRight className="mt-2 shrink-0 text-brand-ink transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function FaqList({ items, schema = false }: { items: Faq[]; schema?: boolean }) {
  return (
    <>
      <div className="divide-y divide-line border-y border-line">
        {items.map((f) => (
          <details key={f.q} className="group [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-display text-[1.45rem] leading-snug transition-colors hover:text-brand-ink">
              {f.q}
              <span aria-hidden className="relative mt-3 size-3.5 shrink-0 text-brand-ink">
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-300 group-open:scale-y-0" />
              </span>
            </summary>
            <p className="max-w-3xl pb-7 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      {schema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
    </>
  );
}

export function FactsBar({ facts, dark = false }: { facts: { label: string; value: string }[]; dark?: boolean }) {
  return (
    <dl
      className={`grid grid-cols-2 gap-px border ${
        ({ 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4", 5: "md:grid-cols-5", 6: "md:grid-cols-3" } as Record<number, string>)[
          facts.length
        ] ?? "md:grid-cols-4"
      } ${dark ? "border-white/10 bg-white/10" : "border-line bg-line"}`}
    >
      {facts.map((f) => (
        <div key={f.label} className={`px-6 py-5 ${dark ? "bg-ink" : "bg-paper"}`}>
          <dt className={`text-[0.68rem] tracking-[0.2em] uppercase ${dark ? "text-white/55" : "text-brand-ink"}`}>{f.label}</dt>
          <dd className="mt-1.5 font-display text-[1.35rem] leading-tight">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Row of large figures with a short label under each (e.g. "15+ / Years in Ranthambore"). */
export function StatRow({ stats, className = "" }: { stats: { value: string; label: string }[]; className?: string }) {
  return (
    <dl
      className={`grid grid-cols-2 gap-y-6 md:divide-x md:divide-line ${
        ({ 3: "md:grid-cols-3", 4: "md:grid-cols-4", 5: "md:grid-cols-5" } as Record<number, string>)[stats.length] ?? "md:grid-cols-4"
      } ${className}`}
    >
      {stats.map((s) => (
        // Label is first in the markup (term, then value) but shown under the figure.
        <div key={s.label} className="flex flex-col-reverse px-4 text-center">
          <dt className="mt-2 text-[0.62rem] tracking-[0.2em] text-brand-ink uppercase">{s.label}</dt>
          <dd className="font-display text-[clamp(1.6rem,1.3rem+0.8vw,2.1rem)] leading-none font-light">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export const photoOf = (id: PhotoId) => photos[id];
