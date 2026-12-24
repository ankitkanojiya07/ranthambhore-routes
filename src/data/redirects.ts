// Old WordPress URLs → new URLs. Kept as 301s so search rankings and shared links carry over.
export const legacyRedirects: [string, string][] = [
  ["/jeep-safari", "/safaris/jeep"],
  ["/private-jeep-safari", "/safaris/jeep/private"],
  ["/shared-jeep-safari", "/safaris/jeep/shared"],
  ["/canter-safari", "/safaris/canter"],
  ["/private-canter-safari", "/safaris/canter"],
  ["/shared-canter-safari", "/safaris/canter"],
  // Canter safaris are always shared, so the separate private / shared pages were merged.
  ["/safaris/canter/private", "/safaris/canter"],
  ["/safaris/canter/shared", "/safaris/canter"],
  ["/chambal-ghariyal-safari", "/safaris/chambal-boat"],

  ["/golden-triangle-tour-with-ranthambore", "/tours/golden-triangle-with-ranthambore"],
  ["/one-day-ranthambore-jungle-adventure", "/tours/one-day-jungle-adventure"],
  ["/weekend-gateway-to-ranthambore", "/tours/one-day-jungle-adventure"],
  ["/ranthambore-luxury-wellness-retreat", "/tours/luxury-wellness-retreat"],
  ["/ranthambore-train-tour", "/tours/ranthambore-train-tour"],
  ["/ranthambore-tiger-and-jhalana-leopard-safari", "/tours/ranthambore-train-tour"],

  ["/ranthambore-regency", "/stays/ranthambore-regency"],
  ["/heritage-haveli", "/stays/heritage-haveli"],
  ["/bagh-palce", "/stays/bagh-palace"],
  ["/aangan-resort", "/stays/aangan-resort"],

  ["/discover-ranthambore", "/ranthambore"],
  ["/geography", "/ranthambore/geography"],
  ["/flora-fauna", "/ranthambore/flora-and-fauna"],
  ["/the-diverse-wildlife-of-ranthambore", "/ranthambore/wildlife"],
  ["/ranthambore-fort", "/ranthambore/fort"],
  ["/bird-watching", "/ranthambore/bird-watching"],

  ["/safari-zones", "/plan/safari-zones"],
  ["/safari-timing", "/plan/safari-timings"],
  ["/best-time-to-visit", "/plan/best-time-to-visit"],
  ["/how-to-get", "/plan/how-to-reach/by-air"],
  ["/how-to-get-here-by-train", "/plan/how-to-reach/by-train"],
  ["/how-to-get-here-by-road", "/plan/how-to-reach/by-road"],
  ["/travel-checklist-packing", "/plan/travel-checklist"],
  ["/do", "/plan/dos-and-donts"],
  ["/frequently-asked-question", "/plan/faq"],

  ["/blogs", "/journal"],
  ["/category/:slug", "/journal"],
  ["/what-tigers-eat-in-ranthambore-understanding-the-prey-base", "/journal/what-tigers-eat-in-ranthambore"],
  ["/why-ranthambore-looks-so-different-from-other-tiger-reserves", "/journal/why-ranthambore-looks-different"],
  ["/ranthambore-safari-zones-explained-which-zone-should-you-choose", "/journal/ranthambore-safari-zones-explained"],
  ["/ranthambore-safari-timings-morning-vs-afternoon-safari", "/journal/morning-vs-afternoon-safari"],
  ["/how-guides-track-tigers-in-ranthambore-7-jungle-signs-to-watch", "/journal/how-guides-track-tigers"],
  [
    "/planning-your-first-ranthambore-wildlife-experience-a-ranthambore-safari-booking-opens-up-the-opportunity-to-discover-one-of-indias-most-famous-tiger-destinations",
    "/journal/planning-your-first-ranthambore-safari",
  ],

  ["/elementor-2863", "/reviews"],
  ["/video-gallery", "/gallery"],
  ["/about-us", "/about"],
  ["/contact-page", "/contact"],
  ["/terms-conditions", "/terms"],

  ["/template", "/"],
  ["/templatw-for-template", "/"],
  ["/final-footer-template", "/"],
];
