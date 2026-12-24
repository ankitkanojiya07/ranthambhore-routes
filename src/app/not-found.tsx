import Link from "next/link";
import { Img } from "@/components/Img";
import { art } from "@/data/photos";

export default function NotFound() {
  return (
    <section className="overflow-hidden bg-cream">
      {/* Dark strip behind the transparent site header, whose links are white until the page scrolls */}
      <div aria-hidden className="h-[4.5rem] bg-forest lg:h-[7.25rem]" />
      <div className="container-x grid items-end gap-10 pt-16 md:grid-cols-[1fr_0.8fr] md:pt-24">
        <div className="pb-16 md:pb-28">
          <p className="eyebrow">404 · Off the trail</p>
          <h1 className="mt-4 font-display text-display font-light">This path has gone cold</h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            The page you’re looking for has moved or no longer exists. Even our best trackers couldn’t find its pugmarks.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-dark">
              Back to home
            </Link>
            <Link href="/safaris" className="btn btn-ghost-dark">
              Explore safaris
            </Link>
          </div>
        </div>
        <div className="mx-auto h-[26rem] w-full max-w-sm overflow-hidden mix-blend-multiply [mask-image:radial-gradient(ellipse_at_50%_55%,black_45%,transparent_75%)] md:h-[34rem]">
          <Img photo={art.tigerSketch} sizes="24rem" className="h-auto w-full -translate-y-[28%]" />
        </div>
      </div>
    </section>
  );
}
