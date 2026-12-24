import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Mail, Phone, Pin, SocialIcon, WhatsApp } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us — Get Your Ranthambore Safari Quote",
  description: "Customise your Ranthambore wildlife itinerary for the best quote. Call, WhatsApp or email Ranthambore Routes, or send us your travel dates.",
  alternates: { canonical: "/contact" },
};

const promises = [
  ["We personalise", "There’s no formula — we simply listen to you and make it happen."],
  ["We expertly plan", "From your itinerary to the small details, we prepare it all on your behalf."],
  ["We don’t settle", "Refining your itinerary until you’re happy, even while you’re travelling."],
];

export default function ContactPage() {
  const channels = [
    { icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
    { icon: WhatsApp, label: "WhatsApp", value: "Chat with a safari expert", href: whatsappLink(), external: true },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Pin, label: "Visit", value: site.address },
  ];
  return (
    <>
      <PageHero
        photo="jeepWithTigers"
        size="sm"
        kicker="Contact"
        title="Let’s plan your safari"
        lede="Customise your Ranthambore wildlife itinerary for the best quote."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="min-w-0">
            <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {channels.map(({ icon: Icon, label, value, href, external }) => {
                const inner = (
                  <>
                    <Icon width={22} height={22} className="text-brand-ink" />
                    <span className="mt-5 block text-[0.68rem] tracking-[0.2em] text-brand-ink uppercase">{label}</span>
                    <span className="mt-1 block font-display text-xl leading-snug [overflow-wrap:anywhere]">{value}</span>
                  </>
                );
                return (
                  <li key={label} className="min-w-0">
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="block h-full bg-paper p-7 transition-colors hover:bg-cream"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="h-full bg-paper p-7">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <ul className="mt-12 space-y-6">
              {promises.map(([t, d]) => (
                <li key={t} className="border-l border-brand pl-6">
                  <p className="font-display text-2xl">{t}</p>
                  <p className="mt-1 text-muted">{d}</p>
                </li>
              ))}
            </ul>

            <div className="mt-12">
              <p className="eyebrow">Follow us</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {site.socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="grid size-11 place-items-center border border-line transition-colors hover:border-ink hover:bg-ink hover:text-white"
                    >
                      <SocialIcon name={s.name} width={18} height={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="enquire" className="scroll-mt-28 border-t-2 border-brand bg-cream p-6 sm:p-12">
            <p className="eyebrow">Enquire</p>
            <h2 className="mt-3 font-display text-[2.4rem] leading-tight">When would you like to travel?</h2>
            <p className="mt-2 mb-8 text-muted">Share a few details and a Ranthambore expert will reply with ideas and a quote.</p>
            <EnquiryForm interest="Contact page" />
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-x overflow-hidden border border-line">
          <iframe
            title="Map of Sawai Madhopur and Ranthambore National Park"
            src="https://maps.google.com/maps?q=Sawai%20Madhopur%20Ranthambore&t=m&z=11&output=embed&iwloc=near"
            loading="lazy"
            className="h-96 w-full"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
