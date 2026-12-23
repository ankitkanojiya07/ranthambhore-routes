import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody, AsideCard } from "@/components/Article";
import { RelatedRow } from "@/components/sections";
import { JsonLd, PageHero } from "@/components/ui";
import { photos } from "@/data/photos";
import { site } from "@/data/site";
import { formatDate, getDoc, listDocs, listSlugs } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return listSlugs("journal").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDoc("journal", slug);
  return {
    title: d.meta.title,
    description: d.meta.description,
    alternates: { canonical: `/journal/${slug}` },
    openGraph: {
      type: "article",
      title: d.meta.title,
      description: d.meta.description,
      publishedTime: d.meta.date,
      images: d.meta.hero ? [photos[d.meta.hero].src.replace(".webp", ".w1200.webp")] : undefined,
    },
  };
}

export default async function JournalPost({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  if (!listSlugs("journal").includes(slug)) notFound();
  const doc = getDoc("journal", slug);
  const others = listDocs("journal").filter((d) => d.slug !== slug).slice(0, 3);
  const hero = doc.meta.hero ?? "tigerOnTrail";

  return (
    <>
      <PageHero
        photo={hero}
        size="md"
        kicker={`${formatDate(doc.meta.date!)} · ${doc.readingMinutes} min read`}
        title={doc.meta.title}
        crumbs={[
          { label: "Journal", href: "/journal" },
          { label: doc.meta.title, href: `/journal/${slug}` },
        ]}
      />
      <ArticleBody
        html={doc.html}
        toc={doc.toc}
        before={<p className="mb-10 font-display text-[1.6rem] leading-snug text-ink-2">{doc.meta.description}</p>}
        aside={<AsideCard title="Ready to see it for yourself?" text="We arrange permits, stays and expert-guided safaris in Ranthambore." href="/contact#enquire" cta="Plan your safari" />}
      />
      <RelatedRow
        eyebrow="Journal"
        title="More from the jungle"
        items={others.map((o) => ({ href: `/journal/${o.slug}`, photo: o.meta.hero ?? "tigerOnTrail", title: o.meta.title, meta: formatDate(o.meta.date!) }))}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: doc.meta.title,
          description: doc.meta.description,
          datePublished: doc.meta.date,
          image: `${site.url}${photos[hero].src}`,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/journal/${slug}`,
        }}
      />
    </>
  );
}
