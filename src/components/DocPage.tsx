import type { ReactNode } from "react";
import type { Doc } from "@/lib/content";
import type { SectionPage } from "@/data/sections";
import { neighbours } from "@/data/sections";
import { ArticleBody, AsideCard, SiblingNav } from "./Article";
import { RelatedRow } from "./sections";
import { PageHero, type Crumb } from "./ui";

/** Standard long-form page: photo hero, article with table of contents, prev/next, related, enquiry. */
export function DocPage({
  doc,
  crumbs,
  kicker,
  section,
  slug,
  before,
  after,
}: {
  doc: Doc;
  crumbs: Crumb[];
  kicker: string;
  section: SectionPage[];
  slug: string;
  before?: ReactNode;
  after?: ReactNode;
}) {
  const { prev, next } = neighbours(section, slug);
  const related = section.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <PageHero photo={doc.meta.hero ?? "tigerOnTrail"} kicker={kicker} title={doc.meta.title} lede={doc.meta.description} crumbs={crumbs} size="sm" />
      <ArticleBody
        html={doc.html}
        toc={doc.toc}
        before={before}
        after={
          <>
            {after}
            <SiblingNav prev={prev} next={next} />
          </>
        }
        aside={
          <AsideCard
            title="Planning a Ranthambore safari?"
            text="Tell us your dates — we’ll handle permits, stays and transfers."
            href="/contact#enquire"
            cta="Get a quote"
          />
        }
      />
      <RelatedRow items={related.map((r) => ({ href: r.href, photo: r.photo, title: r.title, text: r.blurb }))} />
    </>
  );
}
