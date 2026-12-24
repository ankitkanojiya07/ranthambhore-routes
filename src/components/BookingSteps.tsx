import { art } from "@/data/photos";
import { Img } from "./Img";

// The four steps follow section 3.3 of the Terms & Conditions (when a booking counts as confirmed).
const steps = [
  {
    title: "Tell us your plans",
    text: "Your dates, how many guests and the kind of safari — by form, WhatsApp or phone. An enquiry is not yet a booking.",
  },
  {
    title: "We check availability",
    text: "Safari permits are limited and issued by the Forest Department. We check what is open for your dates.",
  },
  {
    title: "You review the quote",
    text: "We send a quotation and the booking conditions for you to read through and accept.",
  },
  {
    title: "Your booking is confirmed",
    text: "Once the payment or advance is received, our team confirms your booking with you.",
  },
];

/** "How booking works": four steps from enquiry to a confirmed safari, over the fort sketch. */
export function BookingSteps({ tone = "cream" }: { tone?: "cream" | "paper" }) {
  return (
    <section className={`relative isolate overflow-hidden py-24 md:py-32 ${tone === "cream" ? "bg-cream" : "bg-paper"}`}>
      <div aria-hidden className="pointer-events-none absolute -right-10 bottom-0 -z-10 w-[26rem] opacity-60 mix-blend-multiply [mask-image:radial-gradient(ellipse_at_60%_65%,black_30%,transparent_70%)] max-md:hidden lg:w-[34rem]">
        <Img photo={art.fortSketch} sizes="32rem" className="h-auto w-full" alt="" />
      </div>
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow">How booking works</p>
          <h2 className="mt-4 font-display text-title">
            From first message <em>to the park gate</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">Four steps, and we handle the permits, vehicles and paperwork in between.</p>
        </div>
        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t border-brand-ink/40 pt-7">
              <span aria-hidden className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-brand-ink" />
              <span className="font-display text-5xl leading-none font-light text-brand-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-display text-[1.6rem] leading-tight">{s.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
