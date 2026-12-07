import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { routing } from "@/i18n/routing";
import { SiteFooter, SiteHeader } from "@/components/web/Layout";
import { CookieConsent, GoogleAnalytics } from "@/components/web/Consent";
import { posts } from "@/lib/data/blog";
import { SITE_URL } from "@/lib/seo";
import "../globals.css";
import "@/styles/site.css";
import "@/styles/home.css";

// Manrope (OFL), served from our own domain: visitors make no request to Google.
// The full variable file from Fontsource rather than next/font/google, because Google's
// trimmed files drop the "ss01" and "cv11" glyph variants the design is drawn with.
// The latin file covers Danish (æ, ø, å).
const manrope = localFont({
  src: "../fonts/manrope-latin-wght.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-sans",
  adjustFontFallback: false, // the "Manrope Fallback" @font-face in globals.css does this job
});

export const viewport: Viewport = {
  themeColor: "#1d4ed8",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Movena · System og software til flyttefirmaer", template: "%s" },
  // favicon.ico (app/favicon.ico) is added by Next itself; this adds the sharper PNG,
  // the home-screen icon and the manifest, all made from public/brand/movena-mark-primary.png.
  icons: {
    icon: [{ url: "/favicon.png", sizes: "96x96", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const hasBlog = posts.length > 0;

  return (
    <html lang={locale} className={manrope.variable}>
      <body>
        <NextIntlClientProvider>
          <a className="skip-link" href="#main-content">
            Gå til indhold
          </a>
          <div className="site">
            <SiteHeader hasBlog={hasBlog} />
            <main id="main-content">{children}</main>
            <SiteFooter hasBlog={hasBlog} />
          </div>
          <CookieConsent />
        </NextIntlClientProvider>
        {/* Google Analytics only after consent. Vercel Analytics sets no cookies.
            Neither ever receives names, phone numbers or emails. */}
        <GoogleAnalytics />
        <Analytics />
      </body>
    </html>
  );
}
