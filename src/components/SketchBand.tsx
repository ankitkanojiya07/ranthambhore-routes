import { art } from "@/data/photos";
import { Img } from "./Img";

/** A closing statement above the tiger-and-crocodile sketch, used as an illustrated section break. */
export function SketchBand() {
  return (
    <section className="overflow-hidden bg-cream pt-20 md:pt-28">
      <div className="container-narrow text-center">
        <p className="eyebrow">Life at the water’s edge</p>
        <p className="mt-5 font-display text-statement font-light">
          Every drive is different. <em>The forest decides</em> what it shows you — we make sure you are in the right place to see it.
        </p>
      </div>
      <div className="mx-auto mt-4 max-w-[100rem] mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent,black_30%)]">
        <Img photo={art.tigerCrocodileSketch} sizes="100vw" className="h-auto w-full" />
      </div>
    </section>
  );
}
