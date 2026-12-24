"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, site, whatsappLink } from "@/data/site";
import { ChevronDown, Cross, Mail, Menu, Phone, WhatsApp } from "./icons";
import { Logo } from "./Logo";

const extraLinks = [
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  // Desktop dropdown currently shown (hover or keyboard focus).
  const [panel, setPanel] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes (state adjusted during render, as React recommends).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
    setOpenGroup(null);
    setPanel(null);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panel]);

  const solid = scrolled || open;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        solid ? "bg-paper text-ink shadow-[0_1px_0_var(--color-line)]" : "photo-shade-top text-white"
      }`}
    >
      {/* Utility bar: location and direct contact, shown only at the top of the page on desktop */}
      <div
        className={`hidden overflow-hidden transition-[height,opacity,border-color] duration-500 lg:block ${
          scrolled ? "h-0 opacity-0" : "h-9 opacity-100"
        } border-b ${solid ? "border-line" : "border-white/15"}`}
      >
        <div className="container-x flex h-9 items-center justify-between text-[0.68rem] tracking-[0.2em] uppercase">
          <p className={solid ? "text-muted" : "text-white/80"}>Ranthambore National Park · Rajasthan, India</p>
          <ul className="flex items-center gap-7">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-2 transition-opacity hover:opacity-70">
                <Phone width={13} height={13} /> {site.phone}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-opacity hover:opacity-70">
                <WhatsApp width={13} height={13} /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition-opacity hover:opacity-70">
                <Mail width={13} height={13} /> Email us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link href="/" className="relative z-10 shrink-0" aria-label={`${site.name} — home`}>
          <Logo className="h-8 lg:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch">
            {mainNav.map((g) => {
              const shown = panel === g.label;
              const lit = shown || isActive(g.href);
              return (
                <li
                  key={g.label}
                  className="relative flex"
                  onMouseEnter={() => setPanel(g.label)}
                  onMouseLeave={() => setPanel(null)}
                  onFocus={() => setPanel(g.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPanel(null);
                  }}
                >
                  <Link
                    href={g.href}
                    aria-current={pathname === g.href ? "page" : undefined}
                    aria-expanded={g.links.length > 0 ? shown : undefined}
                    onClick={() => setPanel(null)}
                    className={`relative flex items-center gap-1.5 px-2.5 text-[0.72rem] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors xl:px-4 xl:tracking-[0.18em] ${
                      lit ? (solid ? "text-brand-ink" : "text-brand-light") : ""
                    }`}
                  >
                    {g.label}
                    {/* Arrow marks the tabs that open a list */}
                    {g.links.length > 0 && (
                      <ChevronDown
                        width={16}
                        height={16}
                        className={`shrink-0 transition-transform duration-300 [&_path]:[stroke-width:2.25] ${shown ? "rotate-180" : ""}`}
                      />
                    )}
                    <span
                      aria-hidden
                      className={`absolute inset-x-2.5 bottom-[1.35rem] h-0.5 bg-current transition-transform duration-300 xl:inset-x-4 ${
                        lit ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>

                  {/* Page names only */}
                  {g.links.length > 0 && (
                    <ul
                      className={`absolute top-full left-0 min-w-56 border border-line bg-paper py-2 text-ink shadow-[0_20px_40px_-20px_rgb(42_37_31/0.35)] transition-[opacity,visibility] duration-200 ${
                        shown ? "visible opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onClick={() => setPanel(null)}
                            className={`flex items-center gap-2 px-5 py-2.5 text-[0.95rem] whitespace-nowrap transition-colors hover:bg-sand hover:text-brand-ink ${
                              pathname === l.href ? "text-brand-ink" : ""
                            }`}
                          >
                            {l.label}
                            {l.children && <ChevronDown width={15} height={15} className="[&_path]:[stroke-width:2.25]" />}
                          </Link>
                          {l.children && (
                            <ul className="pb-1">
                              {l.children.map((c) => (
                                <li key={c.href}>
                                  <Link
                                    href={c.href}
                                    onClick={() => setPanel(null)}
                                    className={`block py-1.5 pr-5 pl-9 text-sm whitespace-nowrap transition-colors hover:bg-sand hover:text-brand-ink ${
                                      pathname === c.href ? "text-brand-ink" : "text-muted"
                                    }`}
                                  >
                                    {c.label}
                                    <span className="sr-only"> {l.label}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={`btn hidden !min-h-11 !px-5 sm:inline-flex lg:hidden xl:inline-flex xl:!px-6 ${solid ? "btn-brand" : "btn-ghost-light"}`}
          >
            Plan your safari
          </Link>
          <button
            type="button"
            className="relative z-10 -mr-2 grid size-11 place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Cross width={26} height={26} /> : <Menu width={26} height={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-paper text-ink transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="container-x pt-6 pb-40">
          <ul className="divide-y divide-line border-y border-line">
            {mainNav.map((g) => {
              const expanded = openGroup === g.label;
              return (
                <li key={g.label}>
                  <div className="flex items-center justify-between">
                    <Link href={g.href} className="flex-1 py-4 font-display text-[1.8rem] leading-tight">
                      {g.label}
                    </Link>
                    {g.links.length > 0 && (
                      <button
                        type="button"
                        className="grid size-11 place-items-center text-brand-ink"
                        aria-expanded={expanded}
                        aria-label={`Show ${g.label} pages`}
                        onClick={() => setOpenGroup(expanded ? null : g.label)}
                      >
                        <ChevronDown width={24} height={24} className={`transition-transform [&_path]:[stroke-width:2.25] ${expanded ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {expanded && (
                    <ul className="border-l border-brand pb-4 pl-4">
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="flex items-center gap-2 py-2 text-muted hover:text-ink">
                            {l.label}
                            {l.children && <ChevronDown width={15} height={15} className="[&_path]:[stroke-width:2.25]" />}
                          </Link>
                          {l.children && (
                            <ul className="mb-1 ml-1 border-l border-line pl-4">
                              {l.children.map((c) => (
                                <li key={c.href}>
                                  <Link href={c.href} className="block py-2 text-sm text-muted hover:text-ink">
                                    {c.label}
                                    <span className="sr-only"> {l.label}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1">
            {extraLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-2 text-[0.72rem] font-medium tracking-[0.2em] uppercase">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href="/contact" className="btn btn-brand">
              Plan your safari
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
              <WhatsApp width={18} height={18} /> WhatsApp a safari expert
            </a>
            <a href={site.phoneHref} className="btn btn-ghost-dark">
              <Phone width={16} height={16} /> {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
