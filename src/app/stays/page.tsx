import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { stayPhotos } from "@/data/photos";
import { stays } from "@/data/stays";

export const metadata: Metadata = {
  title: "Luxury & Heritage Stays in Ranthambore",
  description:
    "Handpicked hotels near Ranthambore National Park: Ranthambore Regency, Heritage Haveli, Bagh Palace and Aangan Resort — booked together with your safaris.",
  alternates: { canonical: "/stays" },
};

export default function StaysHub() {
  return (
    <>
      <PageHero
        photo={stayPhotos["heritage-haveli"][0]}
        kicker="Handpicked stays. Exceptional experiences."
        title="Luxury & heritage stays"
        lede="Your accommodation is just as important as your safari. We work with carefully selected luxury hotels and heritage properties that reflect the warmth, comfort, and hospitality Rajasthan is known for."
        crumbs={[{ label: "Stays", href: "/stays" }]}
      />
      <section className="py-24 md:py-32">
        <div className="container-x divide-y divide-line">
          {stays.map((s, i) => {
            const imgs = stayPhotos[s.slug];
            return (
              <Link
                key={s.slug}
                href={`/stays/${s.slug}`}
                className={`group grid gap-10 py-14 first:pt-0 last:pb-0 lg:gap-16 ${i % 2 ? "lg:grid-cols-[1.1fr_1fr]" : "lg:grid-cols-[1fr_1.1fr]"}`}
              >
                <div className={`grid grid-cols-3 gap-1 ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="img-zoom relative col-span-2 row-span-2 aspect-[4/3] overflow-hidden lg:aspect-auto">
                    <Img photo={imgs[0]} fill sizes="(min-width: 1024px) 40vw, 66vw" />
                  </div>
                  <div className="relative aspect-square overflow-hidden lg:aspect-auto lg:min-h-36">
                    <Img photo={imgs[1]} fill sizes="20vw" />
                  </div>
                  <div className="relative aspect-square overflow-hidden lg:aspect-auto lg:min-h-36">
                    <Img photo={imgs[2]} fill sizes="20vw" />
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="eyebrow">{s.label}</p>
                  <h2 className="mt-4 font-display text-title transition-colors group-hover:text-brand-ink">{s.name}</h2>
                  <p className="mt-3 font-display text-xl text-muted italic">{s.line}</p>
                  <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.92rem]">
                    {s.facts.slice(0, 4).map((f) => (
                      <li key={f.label}>
                        <span className="block text-[0.68rem] tracking-[0.2em] text-brand-ink uppercase">{f.label}</span>
                        {f.value}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-9">
                    <span className="link-arrow">
                      View property <ArrowRight width={15} height={15} />
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
