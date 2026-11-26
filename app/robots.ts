import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Vercel preview deployments are kept out of search engines by Vercel itself.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
