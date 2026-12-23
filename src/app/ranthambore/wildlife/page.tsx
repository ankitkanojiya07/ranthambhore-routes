import type { Metadata } from "next";
import { Img } from "@/components/Img";
import { RelatedRow } from "@/components/sections";
import { PageHero } from "@/components/ui";
import type { PhotoId } from "@/data/photos";
import { ranthamborePages } from "@/data/sections";
import { wildlife, wildlifeIntro } from "@/data/wildlife";

export const metadata: Metadata = {
  title: "Wildlife of Ranthambore — Tigers, Leopards, Reptiles & Birds",
  description: wildlifeIntro,
  alternates: { canonical: "/ranthambore/wildlife" },
};

const categoryPhoto: Record<string, PhotoId> = { Mammals: "tigerProfile", Reptiles: "monitorLizard", Birds: "kingfisherBranch" };

const speciesPhoto: Record<string, PhotoId> = {
  "Bengal Tiger": "tigerStalking",
  "Indian Leopard": "leopard",
  "Jungle Cat": "jungleCat",
  "Sambar Deer": "sambar",
  "Chital (Spotted Deer)": "chitalHerd",
  "Sloth Bear": "slothBear",
  "Hanuman Langur": "langurRimLight",
  "Bengal Monitor": "monitorLizard",
  "Indian Eagle-Owl": "eagleOwl",
  "Painted Stork": "storks",
  "White-throated Kingfisher": "kingfisher",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function WildlifePage() {
  const total = wildlife.reduce((n, c) => n + c.groups.reduce((m, g) => m + g.species.length, 0), 0);
  return (
    <>
      <PageHero
        photo="tigerCubs"
        kicker="Discover Ranthambore"
        title="Wildlife of Ranthambore"
        lede={wildlifeIntro}
        crumbs={[
          { label: "Ranthambore", href: "/ranthambore" },
          { label: "Wildlife", href: "/ranthambore/wildlife" },
        ]}
      />

      <nav aria-label="Wildlife categories" className="sticky top-[4.5rem] z-30 border-b border-line bg-paper/95 backdrop-blur lg:top-20">
        <div className="container-x no-scrollbar flex gap-2 overflow-x-auto py-3">
          {wildlife.map((c) => (
            <a key={c.name} href={`#${slug(c.name)}`} className="shrink-0 rounded-full border border-line px-5 py-2 text-sm hover:border-brand hover:text-brand-ink">
              {c.name} <span className="text-muted">· {c.groups.reduce((m, g) => m + g.species.length, 0)}</span>
            </a>
          ))}
          <span className="ml-auto hidden shrink-0 self-center text-sm text-muted md:block">{total} species profiled</span>
        </div>
      </nav>

      {wildlife.map((c, ci) => (
        <section key={c.name} id={slug(c.name)} className={`scroll-mt-36 py-20 md:py-24 ${ci % 2 ? "bg-cream" : ""}`}>
          <div className="container-x">
            <div className="grid items-end gap-10 lg:grid-cols-[1.7fr_1fr]">
              <div>
                <p className="eyebrow">{String(ci + 1).padStart(2, "0")} · Category</p>
                <h2 className="mt-3 font-display text-title">{c.name}</h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{c.intro}</p>
              </div>
              <div className="relative aspect-[16/9] overflow-hidden">
                <Img photo={categoryPhoto[c.name] ?? "tigerOnTrail"} fill sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
            </div>

            {c.groups.map((g) => (
              <div key={g.name} className="mt-16">
                <h3 className="flex items-center gap-4 font-display text-3xl">
                  {g.name}
                  <span className="h-px flex-1 bg-line" aria-hidden />
                </h3>
                <div className="mt-8 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {g.species.map((s) => {
                    const ph = speciesPhoto[s.name];
                    return (
                      <article key={s.name} className="flex flex-col overflow-hidden border border-line bg-paper">
                        {ph && (
                          <div className="relative aspect-[16/9]">
                            <Img photo={ph} fill sizes="(min-width: 1280px) 30vw, (min-width: 768px) 50vw, 100vw" />
                          </div>
                        )}
                        <div className="p-7">
                          <h4 className="font-display text-[1.75rem] leading-tight">{s.name}</h4>
                          {s.scientific && <p className="mt-1 text-sm text-brand-ink italic">{s.scientific}</p>}
                          <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-ink-2">
                            {s.facts.map((f) => (
                              <li key={f} className="relative pl-5 before:absolute before:top-[0.65em] before:left-0 before:h-px before:w-2.5 before:bg-brand-ink">
                                {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <RelatedRow
        items={ranthamborePages
          .filter((p) => p.slug !== "wildlife")
          .slice(0, 3)
          .map((p) => ({ href: p.href, photo: p.photo, title: p.title, text: p.blurb }))}
      />
    </>
  );
}
