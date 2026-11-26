import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { FeaturePage } from "@/components/web/pages/FeaturePage";
import { features, getFeature } from "@/lib/data/features";
import { pageMeta } from "@/lib/seo";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return features.map((feature) => ({ slug: feature.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const feature = getFeature((await params).slug);
  if (!feature) return {};
  return pageMeta({
    title: `${feature.shortTitle} · Movena`,
    description: feature.lead,
    path: `/funktioner/${feature.slug}`,
  });
}

export default async function Page({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const feature = getFeature(slug);
  if (!feature) notFound();
  return <FeaturePage slug={feature.slug} />;
}
