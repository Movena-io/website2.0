import { setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/web/pages/OtherPages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Vilkår · Movena",
  description: "Vilkår for brug af movena.io.",
  path: "/vilkaar",
});

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <LegalPage privacy={false} />;
}
