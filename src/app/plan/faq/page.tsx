import type { Metadata } from "next";
import Link from "next/link";
import { FaqList, PageHero } from "@/components/ui";
import { faqs } from "@/data/faqs";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Ranthambore Safari FAQs",
  description: "Answers to common questions about Ranthambore safaris: zones, jeep vs canter, timings, weather, children, photography, cancellations and more.",
  alternates: { canonical: "/plan/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        photo="tigerDryGrass"
        size="sm"
        kicker="Plan your trip"
        title="Frequently asked questions"
        lede="Everything travellers ask us before their first Ranthambore safari."
        crumbs={[
          { label: "Plan your trip", href: "/plan" },
          { label: "FAQ", href: "/plan/faq" },
        ]}
      />
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
          <FaqList items={faqs} schema />
          <aside>
            <div className="sticky top-28 border border-line bg-cream p-7">
              <p className="font-display text-2xl leading-tight">Still have a question?</p>
              <p className="mt-2 text-muted">Our team replies quickly — usually within a few hours.</p>
              <div className="mt-6 grid gap-3">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                  WhatsApp us
                </a>
                <a href={site.phoneHref} className="btn btn-ghost-dark">
                  {site.phone}
                </a>
                <Link href="/contact" className="link-arrow mt-2">
                  Contact page
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
