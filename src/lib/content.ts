import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import type { PhotoId } from "@/data/photos";

// Long-form pages live as markdown in /content. They are read and rendered at build time only.

export type Collection = "ranthambore" | "plan" | "journal" | "pages";
export type TocItem = { id: string; text: string };
export type DocMeta = { title: string; description: string; hero?: PhotoId; date?: string };
export type Doc = { slug: string; meta: DocMeta; html: string; toc: TocItem[]; readingMinutes: number };

const CONTENT_DIR = path.join(process.cwd(), "content");

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&[a-z]+;/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/[’'"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function renderMarkdown(source: string) {
  const toc: TocItem[] = [];
  const used = new Map<string, number>();

  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const html = this.parser.parseInline(tokens);
        const plain = html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "’");
        let id = slugify(plain) || "section";
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n + 1}`;
        if (depth === 2) toc.push({ id, text: plain });
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      list(token: Tokens.List) {
        const isTask = token.items.length > 0 && token.items.every((i) => i.task);
        const isLabelled =
          !token.ordered &&
          token.items.length > 1 &&
          token.items.every((i) => /^\*\*[^*]+?\*\*/.test(i.text.trim()) && /^\*\*[^*]+?:\*\*|^\*\*[^*]+?\*\*\s*[–—-]/.test(i.text.trim()));
        if (!isTask && !isLabelled) return false;
        const body = token.items.map((item) => this.listitem(item)).join("");
        return `<ul class="${isTask ? "checklist" : "label-list"}">\n${body}</ul>\n`;
      },
      checkbox({ checked }: Tokens.Checkbox) {
        return `<input type="checkbox" ${checked ? "checked " : ""}aria-label="Tick off" /> `;
      },
      table(token: Tokens.Table) {
        const head = token.header.map((c) => `<th scope="col">${this.parser.parseInline(c.tokens)}</th>`).join("");
        const rows = token.rows
          .map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`)
          .join("\n");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
      link({ href, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.includes("ranthamboreroutes.com");
        return external
          ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`
          : `<a href="${href}">${text}</a>`;
      },
      image() {
        return "";
      },
    },
  });

  const html = marked.parse(source, { async: false }) as string;
  return { html, toc };
}

export function getDoc(collection: Collection, slug: string): Doc {
  const file = path.join(CONTENT_DIR, collection, `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const { html, toc } = renderMarkdown(content);
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    meta: {
      title: String(data.title),
      description: String(data.description ?? ""),
      hero: data.hero as PhotoId | undefined,
      date: data.date ? String(data.date) : undefined,
    },
    html,
    toc,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

/** The markdown body of a document, without front matter (used for llms-full.txt). */
export function getMarkdown(collection: Collection, slug: string): string {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, collection, `${slug}.md`), "utf8");
  return matter(raw).content.trim();
}

export function listSlugs(collection: Collection): string[] {
  return fs
    .readdirSync(path.join(CONTENT_DIR, collection))
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function listDocs(collection: Collection): Doc[] {
  // Newest first when the documents are dated (journal posts).
  return listSlugs(collection)
    .map((s) => getDoc(collection, s))
    .sort((a, b) => (b.meta.date ?? "").localeCompare(a.meta.date ?? ""));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
