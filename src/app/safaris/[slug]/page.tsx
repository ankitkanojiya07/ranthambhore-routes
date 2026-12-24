import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BookingSteps } from "@/components/BookingSteps";
import { GoodToKnow } from "@/components/GoodToKnow";
import { ArtFigure, NumberedCards, OptionCompare, SideEnquiry, Timeline } from "@/components/SafariBlocks";
import { RelatedRow } from "@/components/sections";
import { FactsBar, FaqList, PageHero } from "@/components/ui";
import { WhatsApp } from "@/components/icons";
import { faqs } from "@/data/faqs";
import { photos } from "@/data/photos";
import { getSafari, safaris } from "@/data/safaris";
import { whatsappLink } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return safaris.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/safaris/[slug]">): Promise<Metadata> {
  const s = getSafari((await params).slug)!;
  const img = photos[s.hero].src.replace(".webp", ".w1200.webp");
  return {
    title: s.seoTitle,
    description: s.description,
    alternates: { canonical: `/safaris/${s.slug}` },
    openGraph: { title: s.seoTitle, description: s.description, images: [img] },
  };
}

export default async function SafariPage({ params }: PageProps<"/safaris/[slug]">) {
  const s = getSafari((await params).slug);
  if (!s) notFound();

  const others = safaris.filter((x) => x.slug !== s.slug);
  // The off-day and child-policy answers are shown in the "Before you book" block above the FAQ.
  const safariFaqs = [faqs[2], faqs[0], faqs[1]];

  return (
    <>
      <PageHero
        photo={s.hero}
        kicker={s.kicker}
        title={s.heading}
        lede={s.tagline}
        crumbs={[
          { label: "Safaris", href: "/safaris" },
          { label: s.navLabel, href: `/safaris/${s.slug}` },
        ]}
      >
        <Link href="/contact#enquire" className="btn btn-brand">
          Plan this safari
        </Link>
        <a href={whatsappLink(`Hello Ranthambore Routes, I would like to book a ${s.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
          <WhatsApp width={18} height={18} /> WhatsApp
        </a>
      </PageHero>

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
          <div>
            <FactsBar facts={s.facts} />
            <div className="mt-12 space-y-5 text-lg leading-relaxed text-ink-2">
              {s.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "font-display text-[1.7rem] leading-snug text-ink" : ""}>
                  {p}
                </p>
              ))}
            </div>
            {s.art && (
              <figure className="mt-12 max-w-xl">
                <ArtFigure which={s.art} />
              </figure>
            )}
          </div>
          <div className="lg:pt-0">{s.sideImage && <SideEnquiry photo={s.sideImage} label={s.name.toLowerCase()} />}</div>
        </div>
      </section>

      {s.advantages && <NumberedCards title={s.advantages.title} items={s.advantages.items} />}

      {s.highlights && (
        <section className="bg-cream py-20 md:py-24">
          <div className="container-x">
            <h2 className="max-w-3xl font-display text-title">{s.highlights.title}</h2>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {s.highlights.items.map((h) => (
                <li key={h.title} className="border border-line bg-paper p-7">
                  <h3 className="font-display text-[1.6rem] leading-tight">{h.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{h.text}</p>
                </li>
              ))}
            </ul>
            {s.closing && <p className="mt-14 max-w-3xl text-lg leading-relaxed text-ink-2">{s.closing}</p>}
          </div>
        </section>
      )}

      {s.steps && <Timeline title={s.steps.title} intro={s.steps.intro} items={s.steps.items} photo={s.slug === "jeep" ? "jeepsAndTigers" : "tigerHills"} />}

      {s.options && <OptionCompare options={s.options} heading={`Private or shared ${s.name.toLowerCase()}?`} />}

      {/* Forest Department permits and policies: not for the Chambal boat safari */}
      {s.slug !== "chambal-boat" && (
        <>
          <GoodToKnow />
          <BookingSteps />
        </>
      )}

      {s.slug !== "chambal-boat" && (
        <section className="py-20 md:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <div>
              <p className="eyebrow">Know before you go</p>
              <h2 className="mt-4 font-display text-title">Safari questions</h2>
              <Link href="/plan/faq" className="btn btn-ghost-dark mt-8">
                All FAQs
              </Link>
            </div>
            <FaqList items={safariFaqs} />
          </div>
        </section>
      )}

      <RelatedRow
        items={[
          ...others.map((o) => ({ href: `/safaris/${o.slug}`, photo: o.hero, title: o.navLabel, meta: "Safari", text: o.tagline.split(".")[0] + "." })),
          { href: "/plan/safari-zones", photo: "lakePavilion" as const, title: "Ranthambore Safari Zones", meta: "Plan your trip" },
        ]}
      />
    </>
  );
}
