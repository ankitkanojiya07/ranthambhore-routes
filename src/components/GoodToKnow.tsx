import Link from "next/link";
import { faqs } from "@/data/faqs";
import { ArrowRight } from "./icons";

// Policy answers are taken word for word from the FAQ data, so they cannot drift apart.
const topics: [title: string, question: string][] = [
  ["Cancellations", "How do I get my refund on cancellation of my safari?"],
  ["Changing your dates", "How can I cancel and reschedule my safari?"],
  ["Children", "Any child policy?"],
  ["Park closure days", "Is there any off day at the park?"],
  ["Documents", "What are the documents that we need to carry along with us?"],
  ["Pick-up and drop", "What are the pick and drop facilities available?"],
];

/** Booking terms shown in the open, before the visitor has to ask. */
export function GoodToKnow() {
  const items = topics.flatMap(([title, q]) => {
    const f = faqs.find((x) => x.q === q);
    return f ? [{ title, text: f.a }] : [];
  });
  return (
    <section className="py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <p className="eyebrow">Before you book</p>
          <h2 className="mt-4 font-display text-title">
            The terms, <em>in plain sight</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            The rules that matter most, set by the Forest Department and by us. Read them before you send a rupee.
          </p>
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
            <Link href="/plan/faq" className="link-arrow">
              All FAQs <ArrowRight width={15} height={15} />
            </Link>
            <Link href="/terms" className="link-arrow">
              Full terms <ArrowRight width={15} height={15} />
            </Link>
          </div>
        </div>
        <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {items.map((it) => (
            <div key={it.title} className="bg-paper p-7 md:p-8">
              <dt className="font-display text-[1.5rem] leading-tight">{it.title}</dt>
              <dd className="mt-3 leading-relaxed text-muted">{it.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
