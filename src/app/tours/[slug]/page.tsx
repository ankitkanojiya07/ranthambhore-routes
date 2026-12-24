import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingSteps } from "@/components/BookingSteps";
import { GoodToKnow } from "@/components/GoodToKnow";
import { RouteMap } from "@/components/RouteMap";
import { SideEnquiry } from "@/components/SafariBlocks";
import { Check, Cross, Pin, WhatsApp } from "@/components/icons";
import { RelatedRow } from "@/components/sections";
import { FactsBar, JsonLd, PageHero } from "@/components/ui";
import { photos } from "@/data/photos";
import { site, whatsappLink } from "@/data/site";
import { getTour, tours, type ItineraryDay } from "@/data/tours";

export const dynamicParams = false;

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tours/[slug]">): Promise<Metadata> {
  const t = getTour((await params).slug)!;
  return {
    title: t.seoTitle,
    description: t.description,
    alternates: { canonical: `/tours/${t.slug}` },
    openGraph: { title: t.seoTitle, description: t.description, images: [photos[t.hero].src.replace(".webp", ".w1200.webp")] },
  };
}

function Stop({ place, title, subtitle, items }: { place: string; title: string; subtitle?: string; items: string[] }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-xs tracking-[0.16em] text-brand-ink uppercase">
        <Pin width={14} height={14} /> {place}
      </p>
      <h3 className="mt-2 font-display text-[1.7rem] leading-tight">{title}</h3>
      {subtitle && <p className="mt-1 text-muted italic">{subtitle}</p>}
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => {
          const m = it.match(/^([^:]{3,40}):\s(.+)$/);
          return (
            <li key={it} className="relative pl-5 leading-relaxed text-ink-2 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-brand-ink">
              {m ? (
                <>
                  <strong className="font-medium text-ink">{m[1]}:</strong> {m[2]}
                </>
              ) : (
                it
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Day({ d, last }: { d: ItineraryDay; last: boolean }) {
  return (
    <li className="relative grid grid-cols-[3.5rem_1fr] gap-5 md:grid-cols-[5rem_1fr] md:gap-8">
      <div className="relative flex flex-col items-center">
        <span className="grid size-14 place-items-center rounded-full border border-brand bg-paper text-center leading-none md:size-16">
          <span>
            <span className="block text-[0.58rem] tracking-[0.2em] text-brand-ink uppercase">Day</span>
            <span className="font-display text-2xl font-light md:text-3xl">{d.day}</span>
          </span>
        </span>
        {!last && <span className="mt-2 w-px flex-1 bg-line" aria-hidden />}
      </div>
      <div className="space-y-8 pb-14">
        <Stop place={d.place} title={d.title} subtitle={d.subtitle} items={d.items} />
        {d.stops?.map((s) => <Stop key={s.title + s.place} {...s} />)}
      </div>
    </li>
  );
}

export default async function TourPage({ params }: PageProps<"/tours/[slug]">) {
  const t = getTour((await params).slug);
  if (!t) notFound();
  const lastDay = t.itinerary[t.itinerary.length - 1];
  const places = t.itinerary.flatMap((d) => [d.place, ...(d.stops?.map((s) => s.place) ?? [])]);
  const endPlace = lastDay.stops?.length ? lastDay.stops[lastDay.stops.length - 1].place : lastDay.place;

  return (
    <>
      <PageHero
        photo={t.hero}
        kicker={`${t.duration} · ${t.route}`}
        title={t.name}
        lede={t.summary}
        crumbs={[
          { label: "Tours", href: "/tours" },
          { label: t.name, href: `/tours/${t.slug}` },
        ]}
      >
        <Link href="/contact#enquire" className="btn btn-brand">
          Get your quote
        </Link>
        <a href={whatsappLink(`Hello Ranthambore Routes, I am interested in the ${t.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
          <WhatsApp width={18} height={18} /> WhatsApp
        </a>
      </PageHero>

      <section className="py-16 md:py-24">
        <div className="container-x">
          <FactsBar
            facts={[
              { label: "Duration", value: t.duration },
              { label: "Route", value: t.route },
              { label: "Starts in", value: t.itinerary[0].place },
              { label: "Ends in", value: endPlace },
            ]}
          />
        </div>
        <div className="container-x mt-16 grid gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
          <div>
            <div className="mb-16 grid items-center gap-8 border border-line bg-cream p-6 sm:grid-cols-[1.1fr_1fr] sm:gap-10 sm:p-8">
              <RouteMap stops={places} train={t.slug === "ranthambore-train-tour"} />
              <div>
                <p className="eyebrow">The route</p>
                <ol className="mt-4 border-t border-line">
                  {[...new Set(places)].map((place, i) => (
                    <li key={place} className="flex items-baseline gap-4 border-b border-line py-3">
                      <span className="font-display text-xl text-brand-ink">{i + 1}</span>
                      <span className="font-display text-[1.45rem] leading-tight">{place}</span>
                      <span className="ml-auto text-sm whitespace-nowrap text-muted">
                        Day {t.itinerary.filter((d) => d.place === place || d.stops?.some((s) => s.place === place)).map((d) => d.day).join(", ")}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <p className="eyebrow">Day by day</p>
            <h2 className="mt-3 font-display text-title">Your itinerary</h2>
            <ol className="mt-12">
              {t.itinerary.map((d, i) => (
                <Day key={d.day} d={d} last={i === t.itinerary.length - 1} />
              ))}
            </ol>

            {t.details && (
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="border border-line bg-paper p-7 md:col-span-2">
                  <h2 className="font-display text-3xl">Highlights</h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {t.details.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <Check width={18} height={18} className="mt-1 shrink-0 text-brand-ink" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border border-line bg-paper p-7">
                  <h2 className="font-display text-3xl">Includes</h2>
                  <ul className="mt-5 space-y-3">
                    {t.details.included.map((h) => (
                      <li key={h} className="flex gap-3">
                        <Check width={18} height={18} className="mt-1 shrink-0 text-brand-ink" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-6">
                  <div className="border border-line bg-paper p-7">
                    <h2 className="font-display text-3xl">Not included</h2>
                    <ul className="mt-5 space-y-3">
                      {t.details.excluded.map((h) => (
                        <li key={h} className="flex gap-3">
                          <Cross width={18} height={18} className="mt-1 shrink-0 text-muted" /> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border border-line bg-cream p-7">
                    <h2 className="font-display text-3xl">Important information</h2>
                    <p className="mt-4 text-[0.68rem] tracking-[0.2em] text-brand-ink uppercase">What to bring</p>
                    <p className="mt-1">{t.details.bring.join(" · ")}</p>
                    <p className="mt-4 text-[0.68rem] tracking-[0.2em] text-brand-ink uppercase">Not allowed</p>
                    <p className="mt-1">{t.details.notAllowed.join(" · ")}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 border-t-2 border-brand bg-cream p-8 md:p-10">
              <p className="eyebrow">Pro-traveller tips</p>
              <ul className="mt-6 space-y-5">
                {t.tips.map((tip) => (
                  <li key={tip.text} className="leading-relaxed text-muted">
                    {tip.title && <strong className="block font-display text-2xl font-normal text-ink">{tip.title}</strong>}
                    {tip.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 overflow-hidden border border-line">
              <iframe
                title="Map of Ranthambore National Park"
                src="https://maps.google.com/maps?q=ranthambhore%20national%20park&t=m&z=10&output=embed&iwloc=near"
                loading="lazy"
                className="h-80 w-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div>
            <SideEnquiry photo={t.sideImage} label={t.name} />
          </div>
        </div>
      </section>

      <BookingSteps />
      <GoodToKnow />

      <RelatedRow
        eyebrow="Curated itineraries"
        items={tours
          .filter((x) => x.slug !== t.slug)
          .map((x) => ({ href: `/tours/${x.slug}`, photo: x.cardImage, title: x.name, meta: x.duration, text: x.route }))}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: t.name,
          description: t.description,
          touristType: "Wildlife",
          provider: { "@type": "TravelAgency", name: site.name, url: site.url },
          itinerary: {
            "@type": "ItemList",
            itemListElement: t.itinerary.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: `Day ${d.day}: ${d.title}` })),
          },
        }}
      />
    </>
  );
}
