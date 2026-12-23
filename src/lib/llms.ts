// Builds /llms.txt and /llms-full.txt (https://llmstxt.org) from the same data the pages use,
// so AI assistants get an accurate, up-to-date summary of the business and its content.

import { faqs } from "@/data/faqs";
import { safaris, safariVariants } from "@/data/safaris";
import { planPages, ranthamborePages, reachModes } from "@/data/sections";
import { site } from "@/data/site";
import { stays } from "@/data/stays";
import { tours } from "@/data/tours";
import { wildlife, wildlifeIntro } from "@/data/wildlife";
import { getDoc, getMarkdown, listDocs } from "./content";

const url = (p: string) => `${site.url}${p}`;
const link = (title: string, p: string, note?: string) => `- [${title}](${url(p)})${note ? `: ${note}` : ""}`;
const firstSentence = (s: string) => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim();

function header(): string {
  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a local travel company in Sawai Madhopur, Rajasthan, India, founded by ${site.founder}. It books jeep and canter safaris in Ranthambore National Park (a tiger reserve), boat safaris on the Chambal River, handpicked hotels near the park, and multi-day tours that include Ranthambore, such as the Golden Triangle (Delhi, Agra, Jaipur).`,
    "",
    "Key facts:",
    `- Location: ${site.address}, India`,
    `- Phone / WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    "- Experience: 15+ years in Ranthambore tourism",
    "- Safaris run in morning and afternoon sessions; permits are limited and issued by the Rajasthan Forest Department, so booking early is advised",
    "- Ranthambore has 10 safari zones; some zones close during the monsoon (July to September)",
    "- Best time to visit: October to February for pleasant weather; March to May for the best tiger sightings",
    "- Tiger sightings depend on nature and are never guaranteed",
    `- Enquiries and quotes: ${url("/contact")}`,
    "",
  ].join("\n");
}

function index(): string {
  const journal = listDocs("journal");
  return [
    "## Safaris",
    ...safaris.map((s) => link(s.name, `/safaris/${s.slug}`, firstSentence(s.description))),
    ...safariVariants.map((v) => link(v.name, `/safaris/${v.parent}/${v.kind}`, firstSentence(v.description))),
    "",
    "## Tours",
    ...tours.map((t) => link(t.name, `/tours/${t.slug}`, `${t.duration}, ${t.route}. ${t.summary}`)),
    "",
    "## Stays",
    ...stays.map((s) => link(s.name, `/stays/${s.slug}`, `${s.label}. ${s.line}`)),
    "",
    "## About Ranthambore",
    link("Discover Ranthambore", "/ranthambore", "Overview of the national park, its landscape and heritage"),
    ...ranthamborePages.map((p) => link(p.title, p.href, p.blurb)),
    "",
    "## Plan your trip",
    ...planPages.filter((p) => p.slug !== "how-to-reach").map((p) => link(p.title, p.href, p.blurb)),
    ...reachModes.map((m) => link(`How to reach Ranthambore ${m.label.toLowerCase()}`, `/plan/how-to-reach/${m.slug}`)),
    "",
    "## Journal",
    ...journal.map((d) => link(d.meta.title, `/journal/${d.slug}`, d.meta.description)),
    "",
    "## Company",
    link("About us", "/about", `Founded by ${site.founder}; services and approach`),
    link("Contact and enquiries", "/contact"),
    link("Guest reviews", "/reviews"),
    link("Photo gallery", "/gallery"),
    "",
    "## Optional",
    link("Full text of this website for AI assistants", "/llms-full.txt"),
    link("Terms & Conditions", "/terms"),
    link("Privacy Policy", "/privacy"),
    link("Sitemap", "/sitemap.xml"),
    "",
  ].join("\n");
}

export function llmsTxt(): string {
  return `${header()}\n${index()}`;
}

/** Every page's content as plain markdown, in one file. */
export function llmsFullTxt(): string {
  const out: string[] = [header(), `Index of pages: ${url("/llms.txt")}`, ""];
  const section = (title: string, path: string, body: string) => out.push(`---\n\n# ${title}\n\nSource: ${url(path)}\n\n${body.trim()}\n`);
  const points = (items: { title: string; text: string }[]) => items.map((i) => `- **${i.title}:** ${i.text}`).join("\n");

  for (const s of safaris) {
    const parts = [s.tagline, s.facts.map((f) => `- ${f.label}: ${f.value}`).join("\n"), ...s.intro];
    if (s.advantages) parts.push(`## ${s.advantages.title}\n\n${points(s.advantages.items)}`);
    if (s.steps) parts.push(`## ${s.steps.title}\n\n${s.steps.intro ? `${s.steps.intro}\n\n` : ""}${points(s.steps.items)}`);
    if (s.highlights) parts.push(`## ${s.highlights.title}\n\n${points(s.highlights.items)}`);
    if (s.closing) parts.push(s.closing);
    if (s.options) parts.push(`## Private or shared\n\n${s.options.map((o) => `- **${o.title}:** ${o.summary} Best for: ${o.bestFor}.`).join("\n")}`);
    section(s.name, `/safaris/${s.slug}`, parts.join("\n\n"));
  }
  for (const v of safariVariants) {
    const parts = [...v.intro, `## ${v.benefits.title}\n\n${points(v.benefits.items)}`];
    if (v.steps) parts.push(`## ${v.steps.title}\n\n${points(v.steps.items)}`);
    section(v.name, `/safaris/${v.parent}/${v.kind}`, parts.join("\n\n"));
  }
  for (const t of tours) {
    const days = t.itinerary
      .map((d) =>
        [`### Day ${d.day}: ${d.title} (${d.place})`, ...d.items.map((i) => `- ${i}`), ...(d.stops ?? []).flatMap((s) => [`**${s.title} (${s.place})**`, ...s.items.map((i) => `- ${i}`)])].join("\n"),
      )
      .join("\n\n");
    const parts = [`${t.duration} · ${t.route}`, t.summary, `## Itinerary\n\n${days}`];
    if (t.details) {
      parts.push(`## Highlights\n\n${t.details.highlights.map((h) => `- ${h}`).join("\n")}`);
      parts.push(`## Included\n\n${t.details.included.map((h) => `- ${h}`).join("\n")}`);
      parts.push(`## Not included\n\n${t.details.excluded.map((h) => `- ${h}`).join("\n")}`);
    }
    parts.push(`## Tips\n\n${t.tips.map((tip) => `- ${tip.title ? `**${tip.title}:** ` : ""}${tip.text}`).join("\n")}`);
    section(t.name, `/tours/${t.slug}`, parts.join("\n\n"));
  }
  for (const s of stays) {
    section(s.name, `/stays/${s.slug}`, [`${s.label}. ${s.line}`, s.facts.map((f) => `- ${f.label}: ${f.value}`).join("\n"), ...s.about].join("\n\n"));
  }

  section(getDoc("ranthambore", "discover").meta.title, "/ranthambore", getMarkdown("ranthambore", "discover"));
  section(
    "Wildlife of Ranthambore",
    "/ranthambore/wildlife",
    [
      wildlifeIntro,
      ...wildlife.map(
        (c) =>
          `## ${c.name}\n\n${c.intro}\n\n` +
          c.groups
            .map((g) => `### ${g.name}\n\n${g.species.map((sp) => `- **${sp.name}**${sp.scientific ? ` (${sp.scientific})` : ""}: ${sp.facts.join(" ")}`).join("\n")}`)
            .join("\n\n"),
      ),
    ].join("\n\n"),
  );
  for (const p of ranthamborePages.filter((x) => x.slug !== "wildlife")) {
    section(getDoc("ranthambore", p.slug).meta.title, p.href, getMarkdown("ranthambore", p.slug));
  }
  for (const p of planPages.filter((x) => x.slug !== "faq" && x.slug !== "how-to-reach")) {
    section(getDoc("plan", p.slug).meta.title, p.href, getMarkdown("plan", p.slug));
  }
  for (const m of reachModes) {
    section(getDoc("plan", m.slug).meta.title, `/plan/how-to-reach/${m.slug}`, getMarkdown("plan", m.slug));
  }
  section("Frequently Asked Questions", "/plan/faq", faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n"));
  for (const d of listDocs("journal")) {
    section(d.meta.title, `/journal/${d.slug}`, `Published ${d.meta.date}\n\n${getMarkdown("journal", d.slug)}`);
  }
  return out.join("\n");
}
