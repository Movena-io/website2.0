import type { MetadataRoute } from "next";
import { posts } from "@/lib/data/blog";
import { features } from "@/lib/data/features";
import { guides } from "@/lib/data/integrationGuides";
import { integrations } from "@/lib/data/integrations";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified?: string) => ({
    url: `${SITE_URL}/da${path}`,
    lastModified: lastModified ? new Date(lastModified) : new Date(),
    priority,
  });
  return [
    page("", 1),
    ...features.map((feature) => page(`/funktioner/${feature.slug}`, 0.8)),
    page("/integrationer", 0.6),
    ...integrations.map((integration) => page(`/integrationer/${integration.slug}`, 0.6)),
    ...guides.map((guide) => page(`/integrationer/${guide.slug}/opsaetning`, 0.5, guide.updated)),
    page("/bliv-ringet-op", 0.9),
    page("/om-os", 0.6),
    page("/blog", 0.7),
    ...posts.map((post) => page(`/blog/${post.slug}`, 0.6, post.date)),
    page("/privatliv", 0.2),
    page("/vilkaar", 0.2),
  ];
}
