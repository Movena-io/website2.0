import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { IntegrationPage } from "@/components/web/pages/IntegrationPages";
import { getIntegration, integrations } from "@/lib/data/integrations";
import { pageMeta } from "@/lib/seo";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return integrations.map((integration) => ({ slug: integration.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const integration = getIntegration((await params).slug);
  if (!integration) return {};
  return pageMeta({
    title: `${integration.name} · Integrationer · Movena`,
    description: integration.hero.lead,
    path: `/integrationer/${integration.slug}`,
    image: "/og/forside.png",
  });
}

export default async function Page({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!getIntegration(slug)) notFound();
  return <IntegrationPage slug={slug} />;
}
