import { setRequestLocale } from "next-intl/server";
import { HomePage } from "@/components/web/pages/HomePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Movena · System og software til flyttefirmaer",
  description:
    "System til flyttefirmaer, som ønsker alt samlet ét sted. Forespørgsler, tilbud, planlægning, medarbejdere og fakturering i én platform.",
  path: "/",
});

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <HomePage />;
}
