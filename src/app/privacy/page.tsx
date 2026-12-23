import type { Metadata } from "next";
import { ArticleBody } from "@/components/Article";
import { PlainHero } from "@/components/ui";
import { getDoc } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const d = getDoc("pages", "privacy");
  return { title: d.meta.title, description: d.meta.description, alternates: { canonical: "/privacy" } };
}

export default function PrivacyPage() {
  const doc = getDoc("pages", "privacy");
  return (
    <>
      <PlainHero title={doc.meta.title} kicker="Legal" lede={doc.meta.description} crumbs={[{ label: "Privacy Policy", href: "/privacy" }]} />
      <ArticleBody html={doc.html} toc={doc.toc} />
    </>
  );
}
