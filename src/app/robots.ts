import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Search engines and AI assistants may read every public page; the enquiry API is off-limits.
// AI crawlers are listed by name so the intent is explicit: being found and cited by
// assistants (ChatGPT, Claude, Perplexity, Gemini…) brings travellers to the site.
// A summary for them lives at /llms.txt and the full text at /llms-full.txt.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: aiCrawlers, allow: ["/", "/llms.txt", "/llms-full.txt"], disallow: "/api/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
