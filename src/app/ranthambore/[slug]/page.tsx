import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPage } from "@/components/DocPage";
import { photos } from "@/data/photos";
import { ranthamborePages } from "@/data/sections";
import { getDoc, listSlugs } from "@/lib/content";

export const dynamicParams = false;

const slugs = () => listSlugs("ranthambore").filter((s) => s !== "discover");

export function generateStaticParams() {
  return slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/ranthambore/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDoc("ranthambore", slug);
  return {
    title: d.meta.title,
    description: d.meta.description,
    alternates: { canonical: `/ranthambore/${slug}` },
    openGraph: { title: d.meta.title, description: d.meta.description, images: d.meta.hero ? [photos[d.meta.hero].src.replace(".webp", ".w1200.webp")] : undefined },
  };
}

export default async function RanthamborePage({ params }: PageProps<"/ranthambore/[slug]">) {
  const { slug } = await params;
  if (!slugs().includes(slug)) notFound();
  const doc = getDoc("ranthambore", slug);
  return (
    <DocPage
      doc={doc}
      slug={slug}
      section={ranthamborePages}
      kicker="Discover Ranthambore"
      crumbs={[
        { label: "Ranthambore", href: "/ranthambore" },
        { label: doc.meta.title, href: `/ranthambore/${slug}` },
      ]}
    />
  );
}
