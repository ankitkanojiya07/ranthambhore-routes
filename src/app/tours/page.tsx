import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { ArrowRight, Clock, Route } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Ranthambore Tours & Itineraries",
  description:
    "Curated Ranthambore tours: the Golden Triangle with Ranthambore, a one-day jungle adventure from Jaipur, a luxury & wellness retreat and a train tour from Delhi.",
  alternates: { canonical: "/tours" },
};

export default function ToursHub() {
  return (
    <>
      <PageHero
        photo="tigerOnRuins"
        kicker="Curated itineraries"
        title="Tours with Ranthambore at their heart"
        lede="We are happy to help you create your personalised itinerary. Start from one of ours — every one can be tailored to your dates, pace and style of stay."
        crumbs={[{ label: "Tours", href: "/tours" }]}
      />
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-x-10 gap-y-20 md:grid-cols-2">
          {tours.map((t) => (
            <Link key={t.slug} href={`/tours/${t.slug}`} className="group flex flex-col">
              <div className="img-zoom relative aspect-[2/1] overflow-hidden">
                <Img photo={t.cardImage} fill sizes="(min-width: 768px) 50vw, 100vw" />
                <span className="absolute top-0 left-0 bg-paper px-4 py-2 text-[0.68rem] font-medium tracking-[0.2em] uppercase">{t.duration}</span>
              </div>
              <div className="flex flex-1 flex-col pt-7">
                <h2 className="font-display text-[2.2rem] leading-tight transition-colors group-hover:text-brand-ink">{t.name}</h2>
                <p className="mt-3 leading-relaxed text-muted">{t.summary}</p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.92rem] text-ink-2">
                  <span className="flex items-center gap-2">
                    <Route width={16} height={16} className="text-brand-ink" /> {t.route}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock width={16} height={16} className="text-brand-ink" /> {t.itinerary.length} day{t.itinerary.length > 1 ? "s" : ""} planned
                  </span>
                </div>
                <span className="mt-auto pt-8">
                  <span className="link-arrow">
                    View itinerary <ArrowRight width={15} height={15} />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
