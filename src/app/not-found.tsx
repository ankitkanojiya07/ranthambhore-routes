import Link from "next/link";
import { Img } from "@/components/Img";

export default function NotFound() {
  return (
    <section className="on-dark relative isolate grid min-h-[80svh] place-items-center overflow-hidden bg-ink px-6 py-40 text-center text-white">
      <Img photo="tigerInGrass" fill sizes="100vw" className="-z-20" />
      <div className="absolute inset-0 -z-10 bg-[rgb(0_0_0/0.35)]" />
      <div className="text-shadow-soft max-w-xl">
        <p className="eyebrow">404 · Off the trail</p>
        <h1 className="mt-4 font-display text-display">This path has gone cold</h1>
        <p className="mt-5 text-lg text-white/75">The page you’re looking for has moved or no longer exists. Even our best trackers couldn’t find its pugmarks.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-brand">
            Back to home
          </Link>
          <Link href="/safaris" className="btn btn-ghost-light">
            Explore safaris
          </Link>
        </div>
      </div>
    </section>
  );
}
