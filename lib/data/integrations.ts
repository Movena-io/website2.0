/*
  The integrations. Every page under /da/integrationer reads from this list:
  the overview, one page per integration, the setup guides and the sitemap.
  The setup guide for each integration is a Markdown file in content/integrationer/<slug>.md.

  Copy comes from Samuel. Anything he hasn't written yet is a visible placeholder
  ("[Mangler tekst: …]"), so it can't go live by accident.
  Slugs never change: Dinero links to /da/integrationer/dinero/opsaetning.
*/

export type Integration = {
  slug: string;
  name: string;
  /** Partner logo in public/integrationer/logos/, transparent background. */
  logo?: string;
  /** "soon" shows a "Kommer snart" label. Only for integrations that are really on the way. */
  status: "live" | "soon";
  /** One line for the overview card. */
  description: string;
  hero: { title: string; lead: string };
  problem: { title: string; rest: string; text: string };
  solution: { title: string; lead: string };
  cards: [Card, Card, Card];
  /** "Det skal I bruge", shown on the navy band and in the guide. */
  requirements: string[];
  /** The short version of the guide's steps, for the navy band. */
  steps: string[];
};

type Card = { tag: string; title: string; text: string };

export const missing = (what: string) => `[Mangler tekst: ${what}]`;

export const isMissing = (text: string) => text.startsWith("[Mangler");

export const integrations: Integration[] = [
  {
    slug: "dinero",
    name: "Dinero",
    status: "live",
    description: missing("Dinero, én linje til oversigten"),
    hero: {
      title: missing("Dinero hero H1"),
      lead: missing("Dinero hero lead"),
    },
    problem: {
      title: missing("Dinero, Kender I det? overskrift"),
      rest: "",
      text: missing("Dinero, Kender I det? tekst"),
    },
    solution: {
      title: missing("Dinero, hvad sendes til Dinero, overskrift"),
      lead: missing("Dinero, hvad sendes til Dinero, lead"),
    },
    cards: [
      { tag: missing("kort 1, tag"), title: missing("kort 1, titel"), text: missing("kort 1, tekst") },
      { tag: missing("kort 2, tag"), title: missing("kort 2, titel"), text: missing("kort 2, tekst") },
      { tag: missing("kort 3, tag"), title: missing("kort 3, titel"), text: missing("kort 3, tekst") },
    ],
    requirements: [
      "En Movena-konto, hvor I er ejer eller administrator.",
      "Dinero Pro eller Dinero Total.",
    ],
    steps: [
      "Gå til Indstillinger og derefter Integrationer i Movena.",
      "Tryk \"Forbind Dinero\", log ind med jeres Dinero-login, og giv Movena adgang.",
      "Tilbage i Movena vælger I firmaet under \"Vælg firma i Dinero\".",
    ],
  },
];

export function getIntegration(slug?: string) {
  return integrations.find((integration) => integration.slug === slug);
}
