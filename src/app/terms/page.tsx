import type { Metadata } from "next";
import { ArticleBody } from "@/components/Article";
import { PlainHero } from "@/components/ui";
import { getDoc } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const d = getDoc("pages", "terms");
  return { title: d.meta.title, description: d.meta.description, alternates: { canonical: "/terms" } };
}

export default function TermsPage() {
  const doc = getDoc("pages", "terms");
  return (
    <>
      <PlainHero title={doc.meta.title} kicker="Legal" crumbs={[{ label: "Terms & Conditions", href: "/terms" }]} />
      <ArticleBody html={doc.html} toc={doc.toc} />
    </>
  );
}
