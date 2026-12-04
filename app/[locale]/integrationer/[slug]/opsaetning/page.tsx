import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { IntegrationGuidePage } from "@/components/web/pages/IntegrationPages";
import { getGuide, guides } from "@/lib/data/integrationGuides";
import { pageMeta } from "@/lib/seo";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return pageMeta({
    title: `${guide.title} · Movena`,
    description: guide.description,
    path: `/integrationer/${guide.slug}/opsaetning`,
    image: "/og/forside.png",
    type: "article",
  });
}

export default async function Page({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!getGuide(slug)) notFound();
  return <IntegrationGuidePage slug={slug} />;
}
