import type { Metadata } from "next";
import { Img } from "@/components/Img";
import { ArrowRight } from "@/components/icons";
import { ArrowLink, Card, FaqList, PageHero, SectionHeading } from "@/components/ui";
import { faqs } from "@/data/faqs";
import { planPages } from "@/data/sections";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Plan Your Ranthambore Trip — Zones, Timings, Best Time & Travel",
  description:
    "Everything you need to plan a Ranthambore safari: safari zones, timings, the best time to visit, how to reach, what to pack, safari etiquette and FAQs.",
  alternates: { canonical: "/plan" },
};

export default function PlanHub() {
  const [lead, ...rest] = planPages;
  return (
    <>
      <PageHero
        photo="lakePavilion"
        kicker="Plan your trip"
        title="Plan your Ranthambore safari"
        lede="Zones, timings, seasons, travel and etiquette — the practical knowledge our guides share with every guest, gathered in one place."
        crumbs={[{ label: "Plan your trip", href: "/plan" }]}
      />
      <section className="py-20 md:py-28">
        <div className="container-x">
          <Link href={lead.href} className="group grid overflow-hidden bg-cream lg:grid-cols-[0.8fr_1fr]">
            <div className="img-zoom relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-72">
              <Img photo={lead.photo} fill sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-14">
              <p className="eyebrow">Start here</p>
              <h2 className="mt-4 font-display text-title">{lead.title}</h2>
              <p className="mt-5 text-lg text-muted">{lead.blurb}</p>
              <span className="mt-9">
                <span className="link-arrow">
                  Read the guide <ArrowRight width={15} height={15} />
                </span>
              </span>
            </div>
          </Link>
          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <Card key={p.href} href={p.href} photo={p.photo} title={p.title} text={p.blurb} cta="Read" />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-cream py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading eyebrow="Quick answers" title="Before you book" action={<ArrowLink href="/plan/faq">All FAQs</ArrowLink>} />
          <FaqList items={faqs.slice(0, 6)} />
        </div>
      </section>
    </>
  );
}
