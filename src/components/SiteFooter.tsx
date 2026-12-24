import Link from "next/link";
import { footerNav, site, whatsappLink } from "@/data/site";
import { Mail, Phone, Pin, SocialIcon, WhatsApp } from "./icons";
import { Img } from "./Img";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-umber text-white/85">
      {/* Background photo under a dark veil, so the text stays readable */}
      <Img photo="tigersRearing" alt="" fill sizes="(min-width: 1024px) 100vw, 300vw" position="54% 50%" className="-z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[rgb(16_14_11/0.68)]" />

      {/* Closing invitation */}
      <div className="border-b border-white/20">
        <div className="container-x grid items-end gap-10 py-20 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-sand!">Begin your journey</p>
            <p className="mt-5 max-w-2xl font-display text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] leading-[1.05] font-light text-white">
              Let us plan your days in <em>tiger country</em>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/contact" className="btn btn-light">
              Plan your safari
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              <WhatsApp width={17} height={17} /> WhatsApp an expert
            </a>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-14 py-20 lg:grid-cols-[1fr_2.2fr] lg:gap-20">
        <div>
          <Link href="/" aria-label={`${site.name} — home`} className="inline-block text-white">
            <Logo className="h-9" />
          </Link>
          <p className="mt-7 max-w-xs text-[0.95rem] leading-relaxed">
            Safaris, stays and tailor-made itineraries, planned by a local team with 15+ years in Ranthambore.
          </p>
          <ul className="mt-8 space-y-3 text-[0.95rem]">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Phone width={16} height={16} className="shrink-0 text-brand-light" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-white">
                <Mail width={16} height={16} className="shrink-0 text-brand-light" /> {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Pin width={16} height={16} className="mt-1 shrink-0 text-brand-light" /> {site.address}
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="eyebrow text-sand!">{col.title}</h2>
              <ul className="mt-6 space-y-3 text-[0.93rem]">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="container-x flex flex-col-reverse items-start justify-between gap-6 py-8 text-[0.8rem] md:flex-row md:items-center">
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <span>© 2011–{new Date().getFullYear()} Ranthambore Routes</span>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-white">
              About us
            </Link>
          </p>
          <ul className="flex gap-1">
            {site.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="grid size-10 place-items-center transition-colors hover:text-sand"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
