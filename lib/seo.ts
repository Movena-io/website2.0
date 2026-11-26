import type { Metadata } from "next";

export const SITE_URL = "https://movena.io";

/**
  Title, description, canonical URL and share tags for one page.
  `path` is locale-free ("/om-os"); the Danish site lives under /da.
  `image` defaults to the page's own share image in public/og.
*/
export function pageMeta({
  title,
  description,
  path,
  image,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const url = `/da${path === "/" ? "" : path}`;
  const og = image ?? `/og/${path === "/" ? "forside" : path.replace(/^\//, "").replace(/\//g, "-")}.png`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: "Movena",
      locale: "da_DK",
      images: [{ url: og, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}
