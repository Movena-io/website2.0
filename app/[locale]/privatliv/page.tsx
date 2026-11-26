import { setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/web/pages/OtherPages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privatlivspolitik · Movena",
  description: "Sådan behandler Movena de oplysninger, I giver os på movena.io.",
  path: "/privatliv",
});

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <LegalPage privacy />;
}
