import Link from "next/link";
import { Carousel } from "@/components/Carousel";
import { HeroSlideshow, type Slide } from "@/components/HeroSlideshow";
import { Img } from "@/components/Img";
import { Star } from "@/components/icons";
import {
  ArrowLink,
  Card,
  FaqList,
  Monogram,
  SectionHeading,
} from "@/components/ui";
import { faqs } from "@/data/faqs";
import { galleryOrder, photos, stayPhotos } from "@/data/photos";
import { ratings } from "@/data/ratings";
import { testimonials } from "@/data/reviews";
import { safaris } from "@/data/safaris";
import { ranthamborePages } from "@/data/sections";
import { stays } from "@/data/stays";
import { founder, team } from "@/data/team";
import { tours } from "@/data/tours";
import { formatDate, listDocs } from "@/lib/content";

// Home hero slideshow. `mobile` keeps the subject in frame when phones crop the photo tall.
const heroSlides: Slide[] = [
  {
    photo: "tigerOnTrail",
    caption: "A tiger on a forest trail",
    mobile: "60% 50%",
    desktop: "50% 40%",
  },
  {
    photo: "tigerLakeHills",
    caption: "Along the lake shore, beneath the Ranthambore hills",
    mobile: "33% 50%",
    desktop: "50% 60%",
  },
  {
    photo: "jeepWithTigers",
    caption: "On safari — a tigress and her cub pass the jeep",
    mobile: "42% 50%",
    desktop: "50% 55%",
  },
  {
    photo: "tigersFighting",
    caption: "Tigers sparring in a forest pool",
    mobile: "40% 50%",
    desktop: "50% 55%",
  },
  {
    photo: "lakePavilion",
    caption: "Old pavilions reflected in the park’s lakes",
    mobile: "38% 50%",
  },
];

const values = [
  {
    title: "Heritage",
    text: "Built on 15+ years of experience and trusted local expertise.",
  },
  {
    title: "Craftsmanship",
    text: "Bespoke itineraries, carefully crafted around every detail.",
  },
  {
    title: "Exclusivity",
    text: "Luxury tailored to every journey, every preference and every moment.",
  },
  {
    title: "Trust",
    text: "Excellence without compromise, in every detail of your journey.",
  },
];

const safariCards = [
  {
    slug: "jeep",
    photo: "leopardAndJeep",
    position: "50% 26%",
    meta: "About 3.5 hours",
    line: "Open-top Maruti Gypsy for up to six — narrow trails, 360° views.",
  },
  {
    slug: "canter",
    photo: "canterWithTiger",
    position: "50% 26%",
    meta: "About 3–3.5 hours",
    line: "Elevated, open-sided seating — ideal for families and groups.",
  },
  {
    slug: "chambal-boat",
    photo: "egret",
    meta: "By boat · Chambal River",
    line: "Gharials, river dolphins and birdlife on the Chambal River.",
  },
] as const;

export default function HomePage() {
  const posts = listDocs("journal")
    .sort((a, b) => (b.meta.date ?? "").localeCompare(a.meta.date ?? ""))
    .slice(0, 3);
  const featureStay = stays[0];
  const pullQuote =
    testimonials.find((t) => t.name === "Noah Anderson") ?? testimonials[0];

  return (
    <>
      {/* 1 — Hero */}
      <section className="on-dark relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
        {/* The page's main heading, kept for search engines and screen readers but not shown */}
        <h1 className="sr-only">
          Luxury Ranthambore safaris — Ranthambore Routes
        </h1>
        <HeroSlideshow
          slides={heroSlides}
          action={
            <Link
              href="/safaris"
              className="btn btn-brand w-full md:w-auto md:min-w-48"
            >
              Explore safaris
            </Link>
          }
        />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[40%] bg-[linear-gradient(to_top,rgb(0_0_0/0.55)_0%,rgb(0_0_0/0.2)_50%,rgb(0_0_0/0)_100%)]" />
      </section>

      {/* 2 — Ratings strip: hidden until real figures are added in data/ratings.ts */}
      {ratings.length > 0 && (
        <section aria-label="Guest ratings" className="border-b border-line">
          <ul className="container-x grid grid-cols-2 gap-y-6 py-9 md:flex md:justify-center md:divide-x md:divide-line">
            {ratings.map((r) => (
              <li key={r.platform} className="text-center md:px-12">
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <p className="text-[0.68rem] font-medium tracking-[0.22em] text-brand-ink uppercase">
                    {r.platform}
                  </p>
                  <p className="mt-1.5 flex items-center justify-center gap-2.5">
                    <span className="font-display text-3xl leading-none">
                      {r.rating.toFixed(1)}
                    </span>
                    <span
                      className="flex text-brand"
                      aria-label={`${r.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} width={13} height={13} />
                      ))}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-muted transition-colors group-hover:text-brand-ink">
                    {r.count.toLocaleString("en-IN")} reviews
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3 — Safaris */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Safari experiences"
            title={
              <>
                Choose your way <em>into the wild</em>
              </>
            }
            text="Morning or afternoon, private or shared — every safari is planned around you, with expert guides and hotel pickup."
            action={<ArrowLink href="/safaris">All safaris</ArrowLink>}
          />
          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {safariCards.map((c) => {
              const s = safaris.find((x) => x.slug === c.slug)!;
              return (
                <Card
                  key={c.slug}
                  href={`/safaris/${c.slug}`}
                  photo={c.photo}
                  position={"position" in c ? c.position : undefined}
                  title={s.navLabel}
                  meta={c.meta}
                  text={c.line}
                  cta="Discover"
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 — Stays: feature + row */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Link
              href={`/stays/${featureStay.slug}`}
              className="group img-zoom relative block aspect-[3/2] overflow-hidden bg-sand"
            >
              <Img
                photo={stayPhotos[featureStay.slug][0]}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </Link>
            <div>
              <p className="eyebrow">Stay</p>
              <h2 className="mt-4 font-display text-title">
                Heritage and luxury, <em>close to the park gates</em>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Partner properties chosen for their service, their location and
                how well they complement a wildlife journey — from a flagship
                retreat by the safari gates to a restored haveli.
              </p>
              <ArrowLink href="/stays" className="mt-9">
                Discover our stays
              </ArrowLink>
            </div>
          </div>
          <ul className="no-scrollbar mt-20 -mr-[clamp(1.25rem,4vw,3rem)] flex snap-x snap-mandatory gap-6 overflow-x-auto pr-[clamp(1.25rem,4vw,3rem)] md:gap-8 lg:mr-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pr-0">
            {stays.map((s) => (
              <li
                key={s.slug}
                className="w-[72%] shrink-0 snap-start sm:w-[42%] lg:w-auto"
              >
                <Card
                  href={`/stays/${s.slug}`}
                  photo={stayPhotos[s.slug][0]}
                  title={s.name}
                  meta={s.label}
                  text={s.line}
                  cta="View property"
                  aspect="aspect-[4/3]"
                  sizes="(min-width: 1024px) 25vw, 70vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 + 6 share a wrapper so the pinned quote stops at the end of the tours section */}
      <div className="relative">
        {/* 5 — Guest voice over a full-bleed photo */}
        <section className="parallax-scope on-dark sticky top-0 isolate overflow-hidden bg-ink py-32 text-white md:py-44">
          <div aria-hidden className="parallax-layer -z-20">
            <Img photo="tigerLakeGrass" fill sizes="100vw" position="50% 45%" />
          </div>
          <div className="absolute inset-0 -z-10 bg-[rgb(20_17_14/0.55)]" />
          <figure className="container-narrow text-center">
            <span
              aria-hidden
              className="mx-auto block font-display text-7xl leading-none text-brand-light"
            >
              “
            </span>
            <blockquote className="mt-2 font-display text-statement font-light italic">
              {pullQuote.quote}
            </blockquote>
            <figcaption className="mt-8 text-[0.72rem] tracking-[0.24em] text-white/80 uppercase">
              {pullQuote.name} · {pullQuote.country}
            </figcaption>
          </figure>
        </section>

        {/* 6 — Tours */}
        <section
          id="packages"
          className="relative z-10 bg-paper py-24 shadow-[0_-24px_48px_-24px_rgb(20_17_14/0.35)] md:py-32"
        >
          <div className="container-x">
            <SectionHeading
              eyebrow="Curated itineraries"
              title={
                <>
                  Journeys with Ranthambore <em>at their heart</em>
                </>
              }
              action={<ArrowLink href="/tours">All tours</ArrowLink>}
            />
            <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {tours.map((t) => (
                <Card
                  key={t.slug}
                  href={`/tours/${t.slug}`}
                  photo={t.cardImage}
                  title={t.name}
                  meta={t.duration}
                  text={t.route}
                  cta="View itinerary"
                  aspect="aspect-[4/3]"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 7 — Beyond the tiger: carousel through the park guides */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Beyond the tiger"
            title={
              <>
                Experience Ranthambore, <em>real and raw</em>
              </>
            }
            text="Leopards and sloth bears, a thousand-year-old fort, lakes full of birdlife — the park rewards those who look beyond the stripes."
          />
          <div className="mt-14">
            <Carousel label="Ranthambore guides" slideClass="w-[72%] sm:w-[42%] lg:w-[23%]">
              {[
                ...ranthamborePages.map((p) => (
                  <Card
                    key={p.href}
                    href={p.href}
                    photo={p.photo}
                    title={p.title}
                    text={p.blurb}
                    cta="Read"
                    aspect="aspect-[4/3]"
                  />
                )),
                <Card
                  key="chambal"
                  href="/safaris/chambal-boat"
                  photo="egret"
                  title="Chambal River"
                  text="Gharials, river dolphins and birdlife from a boat on the Chambal."
                  cta="Discover"
                  aspect="aspect-[4/3]"
                />,
              ]}
            </Carousel>
          </div>
        </div>
      </section>

      {/* 8 — Welcome: three-photo collage beside the story, figures below */}
      <section className="py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[0.8fr_1fr] lg:gap-24">
          {/* Collage: two stacked photos, a taller one set lower beside them */}
          <div className="mx-auto grid w-full max-w-md grid-cols-[0.78fr_1fr] gap-4 md:gap-5">
            <div className="grid gap-4 md:gap-6">
              <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                <Img
                  photo="lakePavilion"
                  fill
                  sizes="(min-width: 1024px) 20vw, 40vw"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                <Img
                  photo="langursAtFort"
                  fill
                  sizes="(min-width: 1024px) 20vw, 40vw"
                />
              </div>
            </div>
            <div className="pt-[38%]">
              <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                <Img
                  photo="tigerInGrass"
                  fill
                  sizes="(min-width: 1024px) 25vw, 55vw"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-12 bg-brand-ink" />
              Welcome to Ranthambore Routes
            </p>
            <h2 className="mt-6 font-display text-title">
              Luxury Ranthambore experiences, <em>planned locally</em>
            </h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                For more than fifteen years we have guided travellers into
                Ranthambore — a forest of tigers, lake pavilions and
                thousand-year-old fort walls.
              </p>
              <p>
                Every safari, every stay, every route is planned by people who
                live at the park’s edge.
              </p>
            </div>
            <ArrowLink href="/about" className="mt-9">
              Our story
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* 9 — Why travel with us + founder */}
      <section className="border-t border-line py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Life at the park’s edge"
            title={
              <>
                Why travel with <em>Ranthambore Routes</em>
              </>
            }
          />
          <ol className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="bg-paper p-8 md:p-10">
                <span className="font-display text-lg text-brand-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-sans text-[0.75rem] font-medium tracking-[0.22em] uppercase">
                  {v.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ol>

          <article className="mt-20 grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16 lg:mx-auto lg:max-w-5xl">
            <Monogram
              name={founder.name}
              light
              className="ml-1.5 size-32 text-5xl md:size-40 md:text-6xl"
            />
            <div>
              <p className="eyebrow">
                {founder.role}
                {founder.since ? ` · ${founder.since}` : ""}
              </p>
              <h3 className="mt-3 font-display text-[2.2rem] leading-tight">
                {founder.name}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {founder.bio}
              </p>
              <ArrowLink href="/about" className="mt-7">
                Meet the team
              </ArrowLink>
            </div>
          </article>
          {team.length > 0 && (
            <ul className="mt-16 grid gap-10 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <li key={m.name}>
                  <Monogram
                    name={m.name}
                    light
                    className="ml-1.5 size-20 text-3xl"
                  />
                  {m.since && <p className="eyebrow mt-6">{m.since}</p>}
                  <h3 className="mt-2 font-display text-2xl leading-tight">
                    {m.name}
                  </h3>
                  <p className="text-sm text-muted">{m.role}</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                    {m.bio}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 10 — Reviews */}
      <section className="border-t border-line bg-cream py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Guest experiences"
            title={
              <>
                What our guests <em>remember</em>
              </>
            }
            action={
              <ArrowLink href="/reviews">Read all guest stories</ArrowLink>
            }
          />
          <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
            {[testimonials[0], testimonials[6], testimonials[11]].map((t) => (
              <li
                key={t.name}
                className="flex flex-col md:px-10 md:first:pl-0 md:last:pr-0"
              >
                <span
                  className="flex text-brand-ink"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} width={13} height={13} />
                  ))}
                </span>
                <blockquote className="mt-6 flex-1 font-display text-[1.5rem] leading-snug font-light">
                  “{t.quote}”
                </blockquote>
                <p className="mt-8 text-[0.72rem] tracking-[0.2em] uppercase">
                  {t.name}
                  <span className="text-muted"> · {t.country}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11 — Gallery */}
      <section id="gallery" className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Through our lens"
            title={
              <>
                The wild, <em>up close</em>
              </>
            }
            action={<ArrowLink href="/gallery">View the gallery</ArrowLink>}
          />
          <div className="mt-14 grid auto-rows-[8rem] grid-cols-2 gap-2 md:auto-rows-[11rem] md:grid-cols-4 md:gap-3">
            {/* One 2×2 feature tile + four singles: fills two rows on desktop and a 2-column grid on mobile without gaps. */}
            {galleryOrder.slice(1, 6).map((id, i) => (
              <Link
                key={id}
                href="/gallery"
                className={`group relative overflow-hidden bg-sand ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              >
                <Img
                  photo={photos[id]}
                  fill
                  sizes={i === 0 ? "50vw" : "25vw"}
                  className="transition-transform duration-[1400ms] group-hover:scale-[1.04]"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12 — Journal */}
      <section className="border-t border-line py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="The journal"
            title={
              <>
                Field notes <em>from the forest</em>
              </>
            }
            action={<ArrowLink href="/journal">All articles</ArrowLink>}
          />
          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {posts.map((p) => (
              <Card
                key={p.slug}
                href={`/journal/${p.slug}`}
                photo={p.meta.hero ?? "tigerOnTrail"}
                title={p.meta.title}
                meta={p.meta.date ? formatDate(p.meta.date) : undefined}
                cta="Read"
                aspect="aspect-[3/2]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 13 — FAQ */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div>
            <p className="eyebrow">Know before you go</p>
            <h2 className="mt-4 font-display text-title">
              Safari questions, <em>answered</em>
            </h2>
            <p className="mt-5 text-lg text-muted">
              Zones, vehicles, weather, children and cancellations — the things
              guests ask us most.
            </p>
            <ArrowLink href="/plan/faq" className="mt-9">
              All FAQs
            </ArrowLink>
          </div>
          <FaqList items={faqs.slice(0, 6)} />
        </div>
      </section>
    </>
  );
}
