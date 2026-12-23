import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { Card, PageHero } from "@/components/ui";
import { formatDate, listDocs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal — Ranthambore Safari Guides & Stories",
  description: "Field notes from Ranthambore: how guides track tigers, what tigers eat, safari zones explained, morning vs afternoon safaris and planning your first visit.",
  alternates: { canonical: "/journal" },
};

export default function JournalIndex() {
  const [featured, ...posts] = listDocs("journal");
  return (
    <>
      <PageHero
        photo="tigerDrinking"
        size="sm"
        kicker="Journal"
        title="Stories from the jungle"
        lede="Field notes, safari know-how and stories from Ranthambore."
        crumbs={[{ label: "Journal", href: "/journal" }]}
      />
      <section className="py-16 md:py-24">
        <div className="container-x">
          <Link href={`/journal/${featured.slug}`} className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="img-zoom relative aspect-[16/10] overflow-hidden">
              <Img photo={featured.meta.hero ?? "tigerOnTrail"} fill sizes="(min-width: 1024px) 48vw, 100vw" />
            </div>
            <div>
              <p className="eyebrow">Latest · {formatDate(featured.meta.date!)}</p>
              <h2 className="mt-3 font-display text-title group-hover:text-brand-ink">{featured.meta.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{featured.meta.description}</p>
              <p className="mt-6 text-sm text-muted">{featured.readingMinutes} min read</p>
            </div>
          </Link>
          <div className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Card
                key={p.slug}
                href={`/journal/${p.slug}`}
                photo={p.meta.hero ?? "tigerOnTrail"}
                title={p.meta.title}
                meta={`${formatDate(p.meta.date!)} · ${p.readingMinutes} min read`}
                text={p.meta.description}
                cta="Read"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
