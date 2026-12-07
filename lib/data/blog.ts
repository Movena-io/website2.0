import fs from "node:fs";
import path from "node:path";

/*
  Blog posts: one Markdown file per post in content/blog/<slug>.md (see the README there).
  The file name is the slug and the URL, so it must match the old site's URL exactly.
*/

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readTime: string;
  author: string;
  cover: string;
  coverAlt: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
};


// Read when the module loads. Blog pages are static, but the [locale] layout imports this
// too, so runtime renders (404s) read it as well. next.config.ts traces content/blog into
// every server function for that reason; do not remove that.
const dir = path.join(process.cwd(), "content/blog");
const files: Record<string, string> = Object.fromEntries(
  fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => [name, fs.readFileSync(path.join(dir, name), "utf8")]),
);

function parse(path: string, raw: string): BlogPost | null {
  const slug = path.split("/").pop()!.replace(/\.md$/, "");
  if (slug.startsWith("_") || slug.toLowerCase() === "readme") return null;
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  if (match) {
    for (const line of match[1].split(/\r?\n/)) {
      const index = line.indexOf(":");
      if (index < 1) continue;
      meta[line.slice(0, index).trim()] = line
        .slice(index + 1)
        .trim()
        .replace(/^["']|["']$/g, "");
    }
  }
  return {
    slug,
    title: meta.title ?? slug,
    description: meta.description ?? "",
    date: meta.date ?? "",
    category: meta.category ?? "",
    readTime: meta.readTime ?? "",
    author: meta.author ?? "",
    cover: meta.cover ?? "",
    coverAlt: meta.coverAlt ?? "",
    seoTitle: meta.seoTitle ?? "",
    seoDescription: meta.seoDescription ?? "",
    body: match ? match[2] : raw,
  };
}

export const posts: BlogPost[] = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .filter((post): post is BlogPost => post !== null)
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug?: string) {
  return posts.find((post) => post.slug === slug);
}

const months = ["jan.", "feb.", "mar.", "apr.", "maj", "jun.", "jul.", "aug.", "sep.", "okt.", "nov.", "dec."];

/** "2026-03-14" as "14. mar. 2026". */
export function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  return `${day}. ${months[month - 1]} ${year}`;
}
