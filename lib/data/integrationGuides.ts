import fs from "node:fs";
import path from "node:path";
import { integrations } from "./integrations";

/*
  Setup guides: one Markdown file per integration in content/integrationer/<slug>.md,
  shown with the same Markdown component as the blog. Read at build time only.
*/

export type IntegrationGuide = {
  slug: string;
  title: string;
  description: string;
  /** "2026-12-04": shown as "Opdateret …". */
  updated: string;
  body: string;
};

const dir = path.join(process.cwd(), "content/integrationer");

function read(slug: string): IntegrationGuide | null {
  const file = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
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
    updated: meta.updated ?? "",
    body: match ? match[2] : raw,
  };
}

export const guides: IntegrationGuide[] = integrations
  .map((integration) => read(integration.slug))
  .filter((guide): guide is IntegrationGuide => guide !== null);

export function getGuide(slug?: string) {
  return guides.find((guide) => guide.slug === slug);
}
