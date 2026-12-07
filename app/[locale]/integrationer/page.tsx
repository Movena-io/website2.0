import { setRequestLocale } from "next-intl/server";
import { IntegrationsIndexPage } from "@/components/web/pages/IntegrationPages";
import { pageMeta } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export const metadata = pageMeta({
  title: "Integrationer · Movena",
  description: "Så taster I ikke det samme ind to gange. Lige nu kan Movena forbindes med Dinero.",
  path: "/integrationer",
  // No share image of its own yet.
  image: "/og/forside.png",
});

export default async function Page({ params }: { params: Params }) {
  setRequestLocale((await params).locale);
  return <IntegrationsIndexPage />;
}
