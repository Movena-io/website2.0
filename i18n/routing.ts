import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["da"],
  defaultLocale: "da",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
