import { setRequestLocale } from "next-intl/server";
import { BlogIndexPage } from "@/components/web/pages/OtherPages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Blog · Movena",
  description: "Viden om drift, salg og planlægning i flyttebranchen fra Movena.",
  path: "/blog",
});

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <BlogIndexPage />;
}
