import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocPage } from "@/components/DocPage";
import { planPages, reachModes } from "@/data/sections";
import { getDoc } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return reachModes.map((m) => ({ mode: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/plan/how-to-reach/[mode]">): Promise<Metadata> {
  const { mode } = await params;
  const d = getDoc("plan", mode);
  return { title: d.meta.title, description: d.meta.description, alternates: { canonical: `/plan/how-to-reach/${mode}` } };
}

export default async function HowToReach({ params }: PageProps<"/plan/how-to-reach/[mode]">) {
  const { mode } = await params;
  if (!reachModes.some((m) => m.slug === mode)) notFound();
  const doc = getDoc("plan", mode);
  return (
    <DocPage
      doc={doc}
      slug="how-to-reach"
      section={planPages}
      kicker="How to reach Ranthambore"
      crumbs={[
        { label: "Plan your trip", href: "/plan" },
        { label: "How to reach", href: "/plan/how-to-reach/by-air" },
        { label: reachModes.find((m) => m.slug === mode)!.label, href: `/plan/how-to-reach/${mode}` },
      ]}
      before={
        <nav aria-label="Ways to reach Ranthambore" className="mb-10 inline-flex rounded-full border border-line bg-cream p-1">
          {reachModes.map((m) => (
            <Link
              key={m.slug}
              href={`/plan/how-to-reach/${m.slug}`}
              aria-current={m.slug === mode ? "page" : undefined}
              className={`rounded-full px-5 py-2 text-sm transition-colors ${m.slug === mode ? "bg-ink text-white" : "text-ink-2 hover:text-brand-ink"}`}
            >
              {m.label}
            </Link>
          ))}
        </nav>
      }
    />
  );
}
