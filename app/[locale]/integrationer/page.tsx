import { setRequestLocale } from "next-intl/server";
import { IntegrationsIndexPage } from "@/components/web/pages/IntegrationPages";
import { pageMeta } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export const metadata = pageMeta({
  title: "Integrationer · Movena",
  description: "Forbind Movena med de programmer, I allerede bruger, så I ikke taster det samme ind to gange.",
  path: "/integrationer",
  // No share image of its own yet.
  image: "/og/forside.png",
});

export default async function Page({ params }: { params: Params }) {
  setRequestLocale((await params).locale);
  return <IntegrationsIndexPage />;
}
