import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo, PhotoId } from "@/data/photos";
import { site, whatsappLink } from "@/data/site";
import { Phone, WhatsApp } from "./icons";
import { Card, SectionHeading } from "./ui";

export type RelatedItem = { href: string; photo: Photo | PhotoId; title: string; meta?: string; text?: string };

export function RelatedRow({
  eyebrow = "Keep exploring",
  title = "You might also like",
  items,
  action,
}: {
  eyebrow?: string;
  title?: string;
  items: RelatedItem[];
  action?: ReactNode;
}) {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} action={action} />
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, 3).map((i) => (
            <Card key={i.href} href={i.href} photo={i.photo} title={i.title} meta={i.meta} text={i.text} cta="View" />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Fixed call / WhatsApp / enquire bar on small screens. */
export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-3 text-[0.66rem] font-medium tracking-[0.16em] uppercase">
        <a href={site.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-ink">
          <Phone width={17} height={17} /> Call
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-x border-line py-2.5 text-ink"
        >
          <WhatsApp width={17} height={17} /> WhatsApp
        </a>
        <Link href="/contact#enquire" className="flex flex-col items-center justify-center gap-1 bg-brand py-2.5 text-ink">
          <span className="font-display text-base leading-none tracking-normal normal-case">Enquire</span>
          Get a quote
        </Link>
      </div>
    </div>
  );
}

/** Floating WhatsApp button for larger screens. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp a safari expert"
      className="fixed right-6 bottom-6 z-40 hidden size-14 place-items-center rounded-full bg-paper text-ink shadow-[0_10px_30px_-10px_rgb(42_37_31/0.5)] ring-1 ring-line transition-colors hover:bg-brand lg:grid"
    >
      <WhatsApp width={26} height={26} />
    </a>
  );
}
