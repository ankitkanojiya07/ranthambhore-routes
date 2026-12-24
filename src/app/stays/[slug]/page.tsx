import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { Check, WhatsApp } from "@/components/icons";
import { RelatedRow } from "@/components/sections";
import { FactsBar, JsonLd, PageHero } from "@/components/ui";
import { stayPhotos } from "@/data/photos";
import { site, whatsappLink } from "@/data/site";
import { getStay, stays } from "@/data/stays";

export const dynamicParams = false;

export function generateStaticParams() {
  return stays.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stays/[slug]">): Promise<Metadata> {
  const s = getStay((await params).slug)!;
  return {
    title: s.seoTitle,
    description: s.description,
    alternates: { canonical: `/stays/${s.slug}` },
    openGraph: { title: s.seoTitle, description: s.description, images: [stayPhotos[s.slug][0].src.replace(".webp", ".w1200.webp")] },
  };
}

export default async function StayPage({ params }: PageProps<"/stays/[slug]">) {
  const s = getStay((await params).slug);
  if (!s) notFound();
  const imgs = stayPhotos[s.slug];
  const about = s.about.map((p, i) => <p key={i}>{p}</p>);

  return (
    <>
      <PageHero
        photo={imgs[0]}
        kicker={s.label}
        title={s.name}
        lede={s.line}
        crumbs={[
          { label: "Stays", href: "/stays" },
          { label: s.name, href: `/stays/${s.slug}` },
        ]}
      >
        <Link href="/contact#enquire" className="btn btn-brand">
          Enquire about {s.name}
        </Link>
      </PageHero>

      <section className="py-16 md:py-24">
        <div className="container-x">
          <FactsBar facts={s.facts} />
        </div>
        <div className="container-x mt-16 grid gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
          <div>
            <p className="eyebrow">About the property</p>
            <h2 className="mt-3 font-display text-title">About {s.name}</h2>
            {s.highlights ? (
              <>
                <ul className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex gap-3 bg-paper p-5 leading-snug">
                      <Check width={18} height={18} className="mt-0.5 shrink-0 text-brand-ink" />
                      {h}
                    </li>
                  ))}
                </ul>
                <details className="group mt-8">
                  <summary className="link-arrow cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Read the full description</span>
                    <span className="hidden group-open:inline">Hide the description</span>
                  </summary>
                  <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-2">{about}</div>
                </details>
              </>
            ) : (
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-2">{about}</div>
            )}
          </div>
          <aside>
            <div className="sticky top-28 border-t-2 border-brand bg-cream p-7">
              <p className="eyebrow">Stay & safari</p>
              <p className="mt-3 font-display text-[1.6rem] leading-tight">Combine {s.name} with your safaris</p>
              <p className="mt-3 text-[0.95rem] text-muted">
                We book your room, safari permits and transfers together, so everything is confirmed in advance.
              </p>
              <div className="mt-6 grid gap-3">
                <Link href="/contact#enquire" className="btn btn-dark">
                  Enquire now
                </Link>
                <a href={whatsappLink(`Hello Ranthambore Routes, I would like to stay at ${s.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
                  <WhatsApp width={18} height={18} /> WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-24">
        <div className="container-x">
          <p className="eyebrow">Gallery</p>
          <h2 className="mt-3 font-display text-title">Our {s.name} gallery</h2>
          <div className="mt-10">
            <Gallery items={imgs} columns={[2, 3, 3]} />
          </div>
        </div>
      </section>

      <RelatedRow
        eyebrow="Handpicked stays"
        title="Other stays we love"
        items={stays
          .filter((x) => x.slug !== s.slug)
          .map((x) => ({ href: `/stays/${x.slug}`, photo: stayPhotos[x.slug][0], title: x.name, meta: x.label, text: x.line }))}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Hotel",
          name: s.name,
          description: s.description,
          image: imgs.slice(0, 3).map((i) => `${site.url}${i.src}`),
          address: { "@type": "PostalAddress", addressLocality: "Sawai Madhopur", addressRegion: "Rajasthan", addressCountry: "IN" },
        }}
      />
    </>
  );
}
