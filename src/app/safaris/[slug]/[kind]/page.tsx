import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NumberedCards, SideEnquiry, Timeline } from "@/components/SafariBlocks";
import { RelatedRow } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { photos } from "@/data/photos";
import { getSafari, getVariant, safariVariants } from "@/data/safaris";

export const dynamicParams = false;

export function generateStaticParams() {
  return safariVariants.map((v) => ({ slug: v.parent, kind: v.kind }));
}

export async function generateMetadata({ params }: PageProps<"/safaris/[slug]/[kind]">): Promise<Metadata> {
  const { slug, kind } = await params;
  const v = getVariant(slug, kind)!;
  return {
    title: v.seoTitle,
    description: v.description,
    alternates: { canonical: `/safaris/${slug}/${kind}` },
    openGraph: { title: v.seoTitle, description: v.description, images: [photos[v.hero].src.replace(".webp", ".w1200.webp")] },
  };
}

export default async function SafariVariantPage({ params }: PageProps<"/safaris/[slug]/[kind]">) {
  const { slug, kind } = await params;
  const v = getVariant(slug, kind);
  const parent = getSafari(slug);
  if (!v || !parent) notFound();
  const sibling = safariVariants.find((x) => x.parent === v.parent && x.kind !== v.kind)!;
  const other = safariVariants.filter((x) => x.parent !== v.parent && x.kind === v.kind)[0];

  return (
    <>
      <PageHero
        photo={v.hero}
        kicker={parent.name}
        title={v.name}
        crumbs={[
          { label: "Safaris", href: "/safaris" },
          { label: parent.navLabel, href: `/safaris/${parent.slug}` },
          { label: v.kind === "private" ? "Private" : "Shared", href: `/safaris/${slug}/${kind}` },
        ]}
        size="md"
      >
        <Link href="/contact#enquire" className="btn btn-brand">
          Enquire now
        </Link>
      </PageHero>

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
          <div>
            <h2 className="font-display text-title">{v.heading}</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-2">
              {v.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-12 border border-line bg-cream p-7">
              <p className="eyebrow">Compare</p>
              <p className="mt-2 font-display text-2xl">Considering a {sibling.name.toLowerCase()} instead?</p>
              <Link href={`/safaris/${sibling.parent}/${sibling.kind}`} className="link-arrow mt-4">
                See the {sibling.name.toLowerCase()}
              </Link>
            </div>
          </div>
          <div>
            <SideEnquiry photo={v.sideImage} label={v.name.toLowerCase()} />
          </div>
        </div>
      </section>

      <NumberedCards title={v.benefits.title} items={v.benefits.items} />
      {v.steps && <Timeline title={v.steps.title} items={v.steps.items} photo={v.hero === "jeepsAndTigers" ? "tigerHills" : "jeepsAndTigers"} />}

      <RelatedRow
        items={[
          { href: `/safaris/${parent.slug}`, photo: parent.hero, title: parent.navLabel, meta: "Overview" },
          { href: `/safaris/${sibling.parent}/${sibling.kind}`, photo: sibling.hero, title: sibling.name, meta: "Safari" },
          ...(other ? [{ href: `/safaris/${other.parent}/${other.kind}`, photo: other.hero, title: other.name, meta: "Safari" }] : []),
        ]}
      />
    </>
  );
}
