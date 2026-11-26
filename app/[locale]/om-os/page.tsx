import { setRequestLocale } from "next-intl/server";
import { AboutPage } from "@/components/web/pages/OtherPages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Om Movena",
  description: "Movena er bygget sammen med flyttebranchen og udvikler sig med jeres forretning.",
  path: "/om-os",
});

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <AboutPage />;
}
