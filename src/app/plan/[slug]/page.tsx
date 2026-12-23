import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPage } from "@/components/DocPage";
import { photos } from "@/data/photos";
import { planPages } from "@/data/sections";
import { getDoc, listSlugs } from "@/lib/content";

export const dynamicParams = false;

const slugs = () => listSlugs("plan").filter((s) => !s.startsWith("by-"));

export function generateStaticParams() {
  return slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/plan/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDoc("plan", slug);
  return {
    title: d.meta.title,
    description: d.meta.description,
    alternates: { canonical: `/plan/${slug}` },
    openGraph: { title: d.meta.title, description: d.meta.description, images: d.meta.hero ? [photos[d.meta.hero].src.replace(".webp", ".w1200.webp")] : undefined },
  };
}

export default async function PlanPage({ params }: PageProps<"/plan/[slug]">) {
  const { slug } = await params;
  if (!slugs().includes(slug)) notFound();
  const doc = getDoc("plan", slug);
  return (
    <DocPage
      doc={doc}
      slug={slug}
      section={planPages}
      kicker="Plan your trip"
      crumbs={[
        { label: "Plan your trip", href: "/plan" },
        { label: doc.meta.title, href: `/plan/${slug}` },
      ]}
    />
  );
}
