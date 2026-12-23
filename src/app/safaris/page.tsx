import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { ArrowRight } from "@/components/icons";
import { LinkTile, PageHero, SectionHeading } from "@/components/ui";
import { safaris, safariVariants } from "@/data/safaris";

export const metadata: Metadata = {
  title: "Ranthambore Safaris — Jeep, Canter & Chambal Boat Safari",
  description:
    "Choose your Ranthambore safari: an open-top jeep for up to six, an elevated canter for groups, private or shared, or a boat safari on the Chambal River.",
  alternates: { canonical: "/safaris" },
};

export default function SafarisHub() {
  return (
    <>
      <PageHero
        photo="jeepsAndTigers"
        kicker="Safari experiences"
        title="Ranthambore safaris"
        lede="Our expert guides turn your wildlife dreams into vivid reality, offering safe, immersive, and truly breathtaking adventures that you will carry with you forever."
        crumbs={[{ label: "Safaris", href: "/safaris" }]}
      />

      <section className="py-24 md:py-32">
        <div className="container-x space-y-24 md:space-y-32">
          {safaris.map((s, i) => (
            <article key={s.slug} className={`grid items-center gap-10 lg:gap-20 ${i % 2 ? "lg:grid-cols-[1fr_0.8fr]" : "lg:grid-cols-[0.8fr_1fr]"}`}>
              <Link href={`/safaris/${s.slug}`} className={`group relative block aspect-[3/2] overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
                <Img photo={s.hero} fill sizes="(min-width: 1024px) 42vw, 100vw" className="transition-transform duration-[1400ms] group-hover:scale-[1.04]" />
              </Link>
              <div>
                <p className="eyebrow">{s.kicker}</p>
                <h2 className="mt-3 font-display text-title">{s.name}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{s.intro[s.slug === "jeep" ? 2 : 0]}</p>
                <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.95rem]">
                  {s.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-[0.68rem] tracking-[0.2em] text-brand-ink uppercase">{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link href={`/safaris/${s.slug}`} className="link-arrow mt-10">
                  Discover the {s.navLabel.toLowerCase()} <ArrowRight width={15} height={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Private or shared"
            title="Have the vehicle to yourselves — or share the adventure"
            text="Private safaris reserve the whole vehicle for your group; shared safaris are the budget-friendly way to explore the same zones with the same expert guides."
          />
          <div className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {safariVariants.map((v) => (
              <LinkTile
                key={`${v.parent}-${v.kind}`}
                href={`/safaris/${v.parent}/${v.kind}`}
                title={v.name}
                text={safaris.find((s) => s.slug === v.parent)?.options?.find((o) => o.kind === v.kind)?.summary}
              />
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
