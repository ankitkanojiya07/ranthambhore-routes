import type { Metadata } from "next";
import { Img } from "@/components/Img";
import { Star } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { guestStories, reviewsIntro, testimonials } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Guest Reviews & Safari Stories",
  description: "What travellers from Denmark, Australia, Germany, the UK, the US and across India say about their Ranthambore safaris with Ranthambore Routes.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        photo="tigerBlueSky"
        kicker="Guest stories"
        title={reviewsIntro.title}
        lede="Real journeys, in our guests’ words — from first-time safari-goers to wildlife photographers returning for their fifth drive."
        crumbs={[{ label: "Reviews", href: "/reviews" }]}
      >
        <a href={reviewsIntro.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-brand">
          <Star width={16} height={16} /> Read our Google reviews
        </a>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-x space-y-20 md:space-y-28">
          {guestStories.map((s, i) => (
            <article key={s.title} className={`grid items-start gap-10 lg:gap-20 ${i % 2 ? "lg:grid-cols-[1fr_0.8fr]" : "lg:grid-cols-[0.8fr_1fr]"}`}>
              <div className={`relative aspect-[3/2] overflow-hidden lg:sticky lg:top-28 ${i % 2 ? "lg:order-2" : ""}`}>
                <Img photo={s.image} fill sizes="(min-width: 1024px) 42vw, 100vw" />
              </div>
              <div>
                <p className="eyebrow">Guest story {String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-display text-title">{s.title}</h2>
                <p className="mt-3 font-display text-xl text-muted italic">{s.subtitle}</p>
                <div className="mt-7 space-y-4 text-lg leading-relaxed text-ink-2">
                  {s.body.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-x">
          <p className="eyebrow">Testimonials</p>
          <h2 className="mt-3 font-display text-title">Kind words from our guests</h2>
          <div className="mt-14 columns-1 gap-10 md:columns-2 xl:columns-3">
            {testimonials.map((t) => (
              <figure key={t.name + t.quote.slice(0, 12)} className="mb-12 break-inside-avoid border-t border-brand pt-7">
                <blockquote className="font-display text-[1.4rem] leading-snug font-light">“{t.quote}”</blockquote>
                <figcaption className="mt-6">
                  <span className="block text-[0.72rem] tracking-[0.2em] uppercase">{t.name}</span>
                  <span className="text-sm text-muted">
                    {t.role} · {t.country}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a href={reviewsIntro.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              <Star width={16} height={16} /> See all reviews on Google
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
