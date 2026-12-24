import type { Metadata } from "next";
import { ArticleBody } from "@/components/Article";
import { Card, PageHero, SectionHeading } from "@/components/ui";
import { ranthamborePages } from "@/data/sections";
import { getDoc } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const d = getDoc("ranthambore", "discover");
  return { title: "Discover Ranthambore — Wildlife, Landscape & Heritage", description: d.meta.description, alternates: { canonical: "/ranthambore" } };
}

export default function RanthamboreHub() {
  const doc = getDoc("ranthambore", "discover");
  return (
    <>
      <PageHero
        photo="flameOfForest"
        kicker="Wilderness and heritage"
        title={doc.meta.title}
        lede={doc.meta.description}
        crumbs={[{ label: "Ranthambore", href: "/ranthambore" }]}
      />
      <section className="bg-cream py-20 md:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Explore the park" title="Get to know Ranthambore" />
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {ranthamborePages.map((p) => (
              <Card key={p.href} href={p.href} photo={p.photo} position={p.position} title={p.title} text={p.blurb} cta="Read" />
            ))}
            <Card href="/safaris/chambal-boat" photo="egret" title="Chambal Gharial Safari" text="A boat safari among gharials, river dolphins and birdlife on the Chambal River." cta="Read" />
          </div>
        </div>
      </section>
      <ArticleBody html={doc.html} toc={doc.toc} />
    </>
  );
}
