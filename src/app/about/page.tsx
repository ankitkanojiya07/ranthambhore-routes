import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { ArrowRight, Check } from "@/components/icons";
import { Card, Monogram, PageHero } from "@/components/ui";
import { stayPhotos } from "@/data/photos";
import { stays } from "@/data/stays";

export const metadata: Metadata = {
  title: "About Us — Local Ranthambore Safari Experts",
  description:
    "Ranthambore Routes was founded by Amit Sharma, who grew up near Ranthambore. 15+ years of local expertise in safaris, handpicked stays and tailor-made wildlife itineraries.",
  alternates: { canonical: "/about" },
};

const services = [
  "Premium Jeep & Canter Safari Bookings",
  "Luxury & Heritage Hotel Reservations",
  "Tailor-Made Wildlife Itineraries",
  "Local Sightseeing Experiences",
  "Fort & Cultural Excursions",
  "Group & Family Tours",
  "Corporate & Educational Trips",
  "Dedicated Travel Assistance",
];

const difference = [
  "15+ Years of Local Expertise",
  "Carefully Selected Hospitality Partners",
  "Personalised Travel Planning",
  "Transparent Booking Process",
  "Trusted Local Network",
  "Responsive Customer Support",
  "Premium Wildlife Experiences",
  "Genuine Recommendations",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        photo="tigerOnRuins"
        kicker="About us"
        title="Experience Ranthambore through local expertise"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div className="space-y-6 text-lg leading-relaxed text-ink-2">
            <p className="font-display text-[1.9rem] leading-snug text-ink">
              At Ranthambore Routes, we believe that every safari is more than just a journey into the wilderness — it’s an opportunity to experience one of India’s most
              iconic tiger reserves through the eyes of passionate local experts.
            </p>
            <p>
              With over 15 years of experience in Ranthambore tourism, we have helped thousands of travellers create unforgettable wildlife memories while ensuring
              comfort, authenticity, and seamless service at every step.
            </p>
            <p>
              From luxury safari bookings to carefully selected accommodations and personalised travel planning, every experience is thoughtfully curated to showcase the
              very best of Ranthambore National Park.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-px self-start border border-line bg-line">
            {[
              ["15+", "years in Ranthambore tourism"],
              ["1000s", "of travellers hosted"],
              ["4", "handpicked partner stays"],
              ["10", "safari zones covered"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse bg-paper p-7">
                <dt className="mt-3 text-[0.7rem] tracking-[0.2em] text-brand-ink uppercase">{l}</dt>
                <dd className="font-display text-5xl font-light">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.75fr_1fr] lg:gap-24">
          <div className="relative aspect-square overflow-hidden">
            <Img photo="fortMusician" fill sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-4 font-display text-title">Built on passion. Driven by experience.</h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                Founded by Amit Sharma, Ranthambore Routes was established with a simple vision — to offer travellers a safari experience that goes beyond conventional
                bookings. Growing up close to Ranthambore and understanding its landscapes, wildlife, and hospitality culture inspired the creation of a travel company
                built on trust, local knowledge, and exceptional service.
              </p>
              <p>
                Today, Ranthambore Routes proudly connects wildlife enthusiasts, photographers, families, and international travellers with authentic safari experiences
                designed around their interests.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="mt-4 font-display text-title">Complete safari & travel solutions</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              We provide end-to-end travel planning for visitors exploring Ranthambore, ensuring every aspect of the journey is handled with precision and care.
            </p>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s} className="flex gap-3 border-t border-line py-4">
                  <Check width={18} height={18} className="mt-0.5 shrink-0 text-brand-ink" /> {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Why us</p>
            <h2 className="mt-4 font-display text-title">The difference lies in local knowledge</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Choosing Ranthambore Routes means travelling with professionals who understand Ranthambore beyond the guidebooks. We combine:
            </p>
            <ol className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {difference.map((s, i) => (
                <li key={s} className="flex items-baseline gap-3 border-t border-line py-4">
                  <span className="font-display text-xl text-brand-ink">{String(i + 1).padStart(2, "0")}</span> {s}
                </li>
              ))}
            </ol>
            <p className="mt-8 text-lg leading-relaxed text-ink-2">
              Every itinerary is thoughtfully planned to ensure your time in Ranthambore is both comfortable and memorable.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow">Where you’ll stay</p>
              <h2 className="mt-4 font-display text-title">Handpicked stays. Exceptional experiences.</h2>
            </div>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Your accommodation is just as important as your safari. That’s why we collaborate with carefully selected luxury hotels and heritage properties that
                reflect the warmth, comfort, and hospitality Rajasthan is known for.
              </p>
              <p>Each partner property is chosen for its quality of service, location, and ability to enhance your overall wildlife journey.</p>
            </div>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {stays.map((s) => (
              <Card
                key={s.slug}
                href={`/stays/${s.slug}`}
                photo={stayPhotos[s.slug][0]}
                title={s.name}
                meta={s.label}
                cta="View property"
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-cream">
            <Monogram name="Amit Sharma" light className="size-48 text-7xl md:size-60 md:text-8xl" />
          </div>
          <div>
            <p className="eyebrow">Meet the founder</p>
            <h2 className="mt-4 font-display text-title">Amit Sharma</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-2">
              With over 15 years of hands-on experience in Ranthambore tourism, Amit Sharma has built strong relationships across the region’s hospitality and wildlife
              ecosystem. His deep understanding of the destination, combined with a commitment to personalised service, forms the foundation of Ranthambore Routes. Every
              itinerary reflects his passion for showcasing Ranthambore’s wildlife while ensuring guests enjoy a seamless, premium travel experience.
            </p>
            <Link href="/contact" className="btn btn-dark mt-8">
              Talk to our team <ArrowRight width={16} height={16} />
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
