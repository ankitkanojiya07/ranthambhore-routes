import type { MetadataRoute } from "next";
import { safaris, safariVariants } from "@/data/safaris";
import { planPages, ranthamborePages, reachModes } from "@/data/sections";
import { site } from "@/data/site";
import { stays } from "@/data/stays";
import { tours } from "@/data/tours";
import { listDocs } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/safaris",
    ...safaris.map((s) => `/safaris/${s.slug}`),
    ...safariVariants.map((v) => `/safaris/${v.parent}/${v.kind}`),
    "/tours",
    ...tours.map((t) => `/tours/${t.slug}`),
    "/stays",
    ...stays.map((s) => `/stays/${s.slug}`),
    "/ranthambore",
    ...ranthamborePages.map((p) => p.href),
    "/plan",
    ...planPages.filter((p) => p.slug !== "how-to-reach").map((p) => p.href),
    ...reachModes.map((m) => `/plan/how-to-reach/${m.slug}`),
    "/journal",
    "/reviews",
    "/gallery",
    "/about",
    "/contact",
    "/terms",
    "/privacy",
  ];
  const posts = listDocs("journal").map((d) => ({
    url: `${site.url}/journal/${d.slug}`,
    lastModified: d.meta.date,
  }));
  return [...paths.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}` })), ...posts];
}
