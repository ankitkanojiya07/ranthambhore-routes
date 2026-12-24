export const site = {
  name: "Ranthambore Routes",
  url: "https://ranthamboreroutes.com",
  tagline: "Your Gateway to Luxury Wildlife Experiences",
  description:
    "Luxury Ranthambore safaris, handpicked stays and tailor-made wildlife itineraries, planned by a local team with 15+ years of experience in Ranthambore.",
  phone: "+91 70140 15365",
  phoneHref: "tel:+917014015365",
  whatsappNumber: "917014015365",
  email: "ranthamboreroutesbooking@gmail.com",
  address: "Ranthambore Road, Sawai Madhopur, Rajasthan",
  founder: "Amit Sharma",
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/ranthamboreroutes", blurb: "Capturing Ranthambore, one story at a time." },
    { name: "YouTube", href: "https://www.youtube.com/@RanthamboreRoutesofficial", blurb: "Watch unforgettable journeys into the wild." },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61591436339253", blurb: "Share memories and experiences." },
    { name: "X", href: "https://x.com/RRoutessafari", blurb: "Latest wildlife news and insights." },
    { name: "Pinterest", href: "https://in.pinterest.com/ranthamboreroutes/", blurb: "Ranthambore in pictures." },
  ],
} as const;

export const whatsappLink = (text = "Hello Ranthambore Routes, I would like to plan a safari.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export type NavLink = { label: string; href: string; children?: NavLink[] };
export type NavGroup = {
  label: string;
  href: string;
  links: NavLink[];
};

export const mainNav: NavGroup[] = [
  {
    label: "Safaris",
    href: "/safaris",
    links: [
      {
        label: "Jeep Safari",
        href: "/safaris/jeep",
        children: [
          { label: "Private", href: "/safaris/jeep/private" },
          { label: "Shared", href: "/safaris/jeep/shared" },
        ],
      },
      { label: "Canter Safari", href: "/safaris/canter" },
      { label: "Chambal Boat Safari", href: "/safaris/chambal-boat" },
    ],
  },
  {
    label: "Tours",
    href: "/tours",
    links: [
      { label: "Golden Triangle with Ranthambore", href: "/tours/golden-triangle-with-ranthambore" },
      { label: "One Day Jungle Adventure", href: "/tours/one-day-jungle-adventure" },
      { label: "Luxury & Wellness Retreat", href: "/tours/luxury-wellness-retreat" },
      { label: "Ranthambore Train Tour", href: "/tours/ranthambore-train-tour" },
    ],
  },
  {
    label: "Stays",
    href: "/stays",
    links: [
      { label: "Ranthambore Regency", href: "/stays/ranthambore-regency" },
      { label: "Heritage Haveli", href: "/stays/heritage-haveli" },
      { label: "Bagh Palace", href: "/stays/bagh-palace" },
      { label: "Aangan Resort", href: "/stays/aangan-resort" },
    ],
  },
  {
    label: "Ranthambore",
    href: "/ranthambore",
    links: [
      { label: "Discover Ranthambore", href: "/ranthambore" },
      { label: "Geography", href: "/ranthambore/geography" },
      { label: "Flora & Fauna", href: "/ranthambore/flora-and-fauna" },
      { label: "Wildlife of Ranthambore", href: "/ranthambore/wildlife" },
      { label: "Ranthambore Fort", href: "/ranthambore/fort" },
      { label: "Bird Watching", href: "/ranthambore/bird-watching" },
    ],
  },
  {
    label: "Plan Your Trip",
    href: "/plan",
    links: [
      { label: "Safari Zones", href: "/plan/safari-zones" },
      { label: "Safari Timings", href: "/plan/safari-timings" },
      { label: "Best Time to Visit", href: "/plan/best-time-to-visit" },
      { label: "How to Reach", href: "/plan/how-to-reach/by-air" },
      { label: "Travel Checklist & Packing", href: "/plan/travel-checklist" },
      { label: "Do's & Don'ts", href: "/plan/dos-and-donts" },
      { label: "FAQ", href: "/plan/faq" },
    ],
  },
  {
    label: "Journal",
    href: "/journal",
    links: [],
  },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Safari Experiences",
    links: [
      { label: "Ranthambore Jeep Safari", href: "/safaris/jeep" },
      { label: "Canter Safari", href: "/safaris/canter" },
      { label: "Chambal Boat Safari", href: "/safaris/chambal-boat" },
      { label: "Safari Zones", href: "/plan/safari-zones" },
      { label: "Safari Timings", href: "/plan/safari-timings" },
      { label: "Safari FAQ", href: "/plan/faq" },
    ],
  },
  {
    title: "Tours & Stays",
    links: [
      { label: "Golden Triangle Tour", href: "/tours/golden-triangle-with-ranthambore" },
      { label: "One Day Jungle Adventure", href: "/tours/one-day-jungle-adventure" },
      { label: "Luxury & Wellness Retreat", href: "/tours/luxury-wellness-retreat" },
      { label: "Ranthambore Train Tour", href: "/tours/ranthambore-train-tour" },
      { label: "Luxury Stays", href: "/stays" },
    ],
  },
  {
    title: "Explore Ranthambore",
    links: [
      { label: "Discover Ranthambore", href: "/ranthambore" },
      { label: "Ranthambore Fort", href: "/ranthambore/fort" },
      { label: "Flora & Fauna", href: "/ranthambore/flora-and-fauna" },
      { label: "Wildlife of Ranthambore", href: "/ranthambore/wildlife" },
      { label: "Bird Watching", href: "/ranthambore/bird-watching" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Plan Your Trip",
    links: [
      { label: "Best Time to Visit", href: "/plan/best-time-to-visit" },
      { label: "How to Reach", href: "/plan/how-to-reach/by-air" },
      { label: "Travel Checklist", href: "/plan/travel-checklist" },
      { label: "Safari Do's & Don'ts", href: "/plan/dos-and-donts" },
      { label: "Journal", href: "/journal" },
      { label: "Guest Reviews", href: "/reviews" },
    ],
  },
];
