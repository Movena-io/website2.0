import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/*
  Redirects from the old Next 13 site (/en and /da) that this repo replaced.
  The new site is Danish only, so every English page goes to its Danish counterpart.
  Old URLs are permanent moves (308), so Google moves the ranking to the new address.
  Danish blog posts keep their exact URLs and need no redirect.
*/

// English blog post -> its Danish version.
const englishPosts: Array<[string, string]> = [
  ["get-more-moving-reviews", "faa-flere-anmeldelser-flyttefirma"],
  ["hidden-time-killers-moving-company-week", "skjult-spildtid-i-et-flyttefirma"],
  ["moving-company-dispatch", "vokset-fra-excel-arket-disponering"],
  ["moving-company-equipment-tracking", "styring-af-flyttemateriel-og-kasser"],
  ["moving-company-job-planning", "planlaegning-af-dagen-i-et-flyttefirma"],
  ["moving-industry-twenty-years-behind", "digitalisering-flyttebranchen"],
  ["moving-quote-follow-up", "opfoelgning-paa-flyttetilbud"],
  ["software-to-moving-companies", "software-til-flyttefirmaer"],
  ["ways-moving-companies-lose-money", "syv-maader-flyttefirmaer-taber-penge"],
  ["what-it-costs-to-run-a-moving-company-on-six-systems", "hvad-det-koster-at-drive-et-flyttefirma-paa-seks-systemer"],
];

// English feature slug -> Danish feature slug (the old feature pages were never public).
const englishFeatures: Array<[string, string]> = [
  ["crm", "crm"],
  ["task-management", "opgavestyring"],
  ["automations", "automationer"],
  ["finance", "oekonomistyring"],
  ["app", "app"],
  ["quote-form", "tilbudsformular"],
  ["sales", "salg"],
  ["warehouse", "lagerstyring"],
];

const moved = (source: string, destination: string) => ({ source, destination, permanent: true });

const nextConfig: NextConfig = {
  /*
    lib/data/blog.ts reads content/blog/*.md from disk when it loads, and the [locale] layout
    imports it. Pages are prerendered, but a 404 is rendered at runtime in a Vercel function,
    and without this the folder is not in that function: every unknown /da/... URL became a 500.
  */
  outputFileTracingIncludes: {
    "/**": ["./content/blog/**/*"],
  },

  async redirects() {
    return [
      // A doubled locale (/da/da/...) came from article links written with /da that the
      // locale-aware Link prefixed again. Google indexed some of them, so move them for good.
      { source: "/da/da/:path*", destination: "/da/:path*", statusCode: 301 },

      // Danish only for now. Temporary (307) until the URL structure is final; see docs/go-live-decisions.md.
      { source: "/", destination: "/da", permanent: false },

      // Logins live in the app.
      { source: "/auth", destination: "https://app.movena.io/login", permanent: false },
      { source: "/signup", destination: "https://app.movena.io/signup", permanent: false },
      moved("/login", "https://app.movena.io/login"),
      { source: "/:locale(en|da)/auth", destination: "https://app.movena.io/login", permanent: false },
      { source: "/:locale(en|da)/signup", destination: "https://app.movena.io/signup", permanent: false },
      moved("/:locale(en|da)/login", "https://app.movena.io/login"),

      // Old landing pages -> the matching feature page.
      moved("/:locale(en|da)/win-more-moves", "/da/funktioner/salg"),
      moved("/da/vind-flere-flytninger", "/da/funktioner/salg"),
      moved("/:locale(en|da)/run-the-day", "/da/funktioner/opgavestyring"),
      moved("/da/hav-styr-paa-dagen", "/da/funktioner/opgavestyring"),
      moved("/:locale(en|da)/get-paid", "/da/funktioner/oekonomistyring"),
      moved("/da/faa-alle-pengene-hjem", "/da/funktioner/oekonomistyring"),
      ...englishFeatures.map(([en, da]) => moved(`/en/features/${en}`, `/da/funktioner/${da}`)),
      moved("/:locale(en|da)/features", "/da"),

      // About, demo, contact and the retired savings calculator.
      moved("/:locale(en|da)/about", "/da/om-os"),
      moved("/:locale(en|da)/book-demo", "/da/bliv-ringet-op"),
      moved("/:locale(en|da)/contact", "/da/bliv-ringet-op"),
      moved("/:locale(en|da)/savings-calculator", "/da/bliv-ringet-op"),
      moved("/savings-calculator", "/da/bliv-ringet-op"),

      // Privacy, data portability and terms.
      moved("/privacy", "/da/privatliv"),
      moved("/privatlivspolitik", "/da/privatliv"),
      moved("/:locale(en|da)/privacy", "/da/privatliv"),
      moved("/:locale(en|da)/privatlivspolitik", "/da/privatliv"),
      moved("/dataportabilitet", "/da/privatliv"),
      moved("/:locale(en|da)/dataportabilitet", "/da/privatliv"),
      moved("/terms", "/da/vilkaar"),
      moved("/:locale(en|da)/terms", "/da/vilkaar"),

      // Blog: English posts to their Danish versions, the rest of /en/blog to the same slug.
      ...englishPosts.map(([en, da]) => moved(`/en/blog/${en}`, `/da/blog/${da}`)),
      moved("/en/blog/:slug", "/da/blog/:slug"),
      moved("/en/blog", "/da/blog"),

      // Anything else in English goes to the Danish front page.
      moved("/en", "/da"),
      moved("/en/:path*", "/da"),

      // Paths typed or linked without the locale.
      moved("/blog", "/da/blog"),
      moved("/blog/:slug([a-z0-9-]+)", "/da/blog/:slug"),
      moved("/om-os", "/da/om-os"),
      moved("/bliv-ringet-op", "/da/bliv-ringet-op"),
      moved("/funktioner/:slug", "/da/funktioner/:slug"),
      moved("/privatliv", "/da/privatliv"),
      moved("/vilkaar", "/da/vilkaar"),
    ];
  },
};

export default withNextIntl(nextConfig);
