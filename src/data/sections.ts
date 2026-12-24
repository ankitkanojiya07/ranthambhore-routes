import type { PhotoId } from "./photos";

export type SectionPage = { slug: string; href: string; title: string; blurb: string; photo: PhotoId; position?: string };

// Order here drives the hub grids and the previous / next links.
export const ranthamborePages: SectionPage[] = [
  { slug: "wildlife", href: "/ranthambore/wildlife", title: "Wildlife of Ranthambore", blurb: "Tigers, leopards, sloth bears, reptiles and birds — 37 species profiled.", photo: "tigerRestingTrack", position: "50% 85%" },
  { slug: "flora-and-fauna", href: "/ranthambore/flora-and-fauna", title: "Flora & Fauna", blurb: "The dry deciduous forest and the animals that depend on it.", photo: "banyanTree" },
  { slug: "geography", href: "/ranthambore/geography", title: "Geography", blurb: "Where the Aravalli and Vindhya ranges meet — hills, lakes and rivers.", photo: "rockyHills" },
  { slug: "fort", href: "/ranthambore/fort", title: "Ranthambore Fort", blurb: "A 10th-century hill fort and UNESCO World Heritage Site above the park.", photo: "chhatriLight" },
  { slug: "bird-watching", href: "/ranthambore/bird-watching", title: "Bird Watching", blurb: "Kingfishers, raptors, waterbirds and winter migrants.", photo: "kingfisher" },
];

export const planPages: SectionPage[] = [
  { slug: "safari-zones", href: "/plan/safari-zones", title: "Safari Zones", blurb: "What each of Ranthambore’s ten tourism zones covers, and how zones are allocated.", photo: "lakePavilion" },
  { slug: "safari-timings", href: "/plan/safari-timings", title: "Safari Timings", blurb: "Morning and evening safari times, month by month.", photo: "chitalGolden" },
  { slug: "best-time-to-visit", href: "/plan/best-time-to-visit", title: "Best Time to Visit", blurb: "Pleasant weather, peak tiger season and the monsoon.", photo: "flameOfForest" },
  { slug: "how-to-reach", href: "/plan/how-to-reach/by-air", title: "How to Reach", blurb: "Getting to Ranthambore by air, by train and by road.", photo: "tigerLakeHills" },
  { slug: "travel-checklist", href: "/plan/travel-checklist", title: "Travel Checklist & Packing", blurb: "What to pack, wear and carry on safari.", photo: "jeepWithTigers" },
  { slug: "dos-and-donts", href: "/plan/dos-and-donts", title: "Do’s & Don’ts", blurb: "Safari etiquette that keeps you safe and protects the forest.", photo: "jeepsAndTigers" },
  { slug: "faq", href: "/plan/faq", title: "Frequently Asked Questions", blurb: "Zones, vehicles, weather, children, refunds and more.", photo: "tigerDryGrass" },
];

export const reachModes = [
  { slug: "by-air", label: "By air" },
  { slug: "by-train", label: "By train" },
  { slug: "by-road", label: "By road" },
] as const;

export function neighbours(list: SectionPage[], slug: string) {
  const i = list.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? { href: list[i - 1].href, title: list[i - 1].title } : undefined,
    next: i >= 0 && i < list.length - 1 ? { href: list[i + 1].href, title: list[i + 1].title } : undefined,
  };
}
