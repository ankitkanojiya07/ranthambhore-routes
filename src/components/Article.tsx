import Link from "next/link";
import type { ReactNode } from "react";
import type { TocItem } from "@/lib/content";
import { ArrowRight } from "./icons";

/** Reading layout: article column with a sticky "On this page" list and an optional aside. */
export function ArticleBody({
  html,
  toc,
  aside,
  before,
  after,
}: {
  html: string;
  toc: TocItem[];
  aside?: ReactNode;
  before?: ReactNode;
  after?: ReactNode;
}) {
  return (
    <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,44rem)_1fr] xl:gap-16">
      <aside className="hidden lg:block">
        {toc.length > 1 && (
          <nav aria-label="On this page" className="sticky top-28">
            <p className="eyebrow">On this page</p>
            <ol className="mt-4 space-y-2.5 border-l border-line text-[0.92rem] leading-snug">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-4 text-muted transition-colors hover:border-brand-ink hover:text-ink">
                    {t.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </aside>
      <div className="min-w-0">
        {before}
        <div className="prose-rr" dangerouslySetInnerHTML={{ __html: html }} />
        {after}
      </div>
      {aside && <aside className="hidden xl:block">{aside}</aside>}
    </div>
  );
}

export function SiblingNav({ prev, next }: { prev?: { href: string; title: string }; next?: { href: string; title: string } }) {
  if (!prev && !next) return null;
  return (
    <nav aria-label="More in this section" className="mt-20 grid gap-8 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className="group border-t border-line pt-5 transition-colors hover:border-brand-ink">
          <span className="text-[0.68rem] tracking-[0.22em] text-brand-ink uppercase">Previous</span>
          <span className="mt-2 block font-display text-2xl leading-tight group-hover:text-brand-ink">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className="group border-t border-line pt-5 text-right transition-colors hover:border-brand-ink">
          <span className="text-[0.68rem] tracking-[0.22em] text-brand-ink uppercase">Next</span>
          <span className="mt-2 flex items-center justify-end gap-2 font-display text-2xl leading-tight group-hover:text-brand-ink">
            {next.title} <ArrowRight width={16} height={16} />
          </span>
        </Link>
      )}
    </nav>
  );
}

export function AsideCard({ title, text, href, cta }: { title: string; text: string; href: string; cta: string }) {
  return (
    <div className="sticky top-28 border-t-2 border-brand bg-cream p-7">
      <p className="eyebrow">Plan with us</p>
      <p className="mt-3 font-display text-[1.6rem] leading-tight">{title}</p>
      <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{text}</p>
      <Link href={href} className="btn btn-dark mt-6 w-full">
        {cta}
      </Link>
    </div>
  );
}
