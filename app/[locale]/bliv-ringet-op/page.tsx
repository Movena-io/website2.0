import { setRequestLocale } from "next-intl/server";
import { CallbackPage } from "@/components/web/pages/OtherPages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Bliv ringet op · Movena",
  description: "Udfyld formularen, så ringer vi jer op og viser Movena med en af jeres egne flytninger.",
  path: "/bliv-ringet-op",
});

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <CallbackPage />;
}
