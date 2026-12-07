/*
  The integrations. Every page under /da/integrationer reads from this list:
  the overview, one page per integration, the setup guides and the sitemap.
  The setup guide for each integration is a Markdown file in content/integrationer/<slug>.md.

  Copy comes from Samuel. Anything he hasn't written yet is a visible placeholder
  ("[Mangler tekst: …]"), so it can't go live by accident.
  Slugs never change: Dinero links to /da/integrationer/dinero/opsaetning.
*/

import { FileUp, RefreshCw, UserPlus, type LucideIcon } from "lucide-react";

export type Integration = {
  slug: string;
  name: string;
  /** Partner logo in public/integrationer/logos/, transparent background. */
  logo?: string;
  /** Partner's own site. The logo in the hero links there (a followed link, for the link exchange). */
  website?: string;
  /** "soon" shows a "Kommer snart" label. Only for integrations that are really on the way. */
  status: "live" | "soon";
  /** One line for the overview card. */
  description: string;
  hero: { title: string; lead: string };
  problem: { title: string; rest: string; text: string };
  /** What travels between Movena and the partner: drawn as the hero's flow visual. */
  flow: { out: string[]; back: string[]; backNote: string };
  solution: { title: string; lead: string };
  cards: [Card, Card, Card];
  /** Short reassurances: what Movena doesn't do, what it doesn't need. */
  promises: Array<{ title: string; text: string }>;
  /** "Det skal I bruge", shown on the navy band. */
  requirements: string[];
  /** The short version of the guide's steps, for the navy band. */
  steps: string[];
};

type Card = { icon: LucideIcon; tag: string; title: string; text: string };

export const missing = (what: string) => `[Mangler tekst: ${what}]`;

export const isMissing = (text: string) => text.startsWith("[Mangler");

/*
  Dinero: every claim comes from the app code (checked 7.12.2026) and Samuel's own description
  of the flow. The copy is a draft for Samuel to approve.
*/
export const integrations: Integration[] = [
  {
    slug: "dinero",
    name: "Dinero",
    logo: "/integrationer/logos/dinero.svg",
    website: "https://dinero.dk",
    status: "live",
    description: "Send fakturakladder til Dinero, og se i Movena, når de er bogført og betalt.",
    hero: {
      title: "Fra færdig opgave til faktura i Dinero",
      lead: "Forbind Movena med Dinero, og send fakturakladden med ét tryk. I Movena kan I se, når den er bogført og betalt.",
    },
    problem: {
      title: "Fakturaen tastes ind to gange",
      rest: "først i jeres system, så i Dinero",
      text: "Når opgaven er færdig, skal kunde, linjer og beløb skrives ind i Dinero igen. Det tager tid, og der sniger sig fejl ind.",
    },
    flow: {
      out: ["Fakturakladde", "Ny kunde"],
      back: ["Bogført", "Betalt", "Krediteret"],
      backNote: "Hvert kvarter",
    },
    solution: {
      title: "Det sender Movena til Dinero",
      lead: "Kun det, I selv beder om. Resten klarer I i Dinero, som I plejer.",
    },
    cards: [
      {
        icon: FileUp,
        tag: "Fakturakladder",
        title: "Sendt med ét tryk",
        text: "Tryk \"Send kladde til Dinero\", så ligger kladden klar i Dinero til at blive bogført.",
      },
      {
        icon: UserPlus,
        tag: "Kunder",
        title: "Oprettet, hvis de mangler",
        text: "Findes kunden ikke i Dinero, opretter Movena den. Kunder, der allerede findes, bliver ikke ændret.",
      },
      {
        icon: RefreshCw,
        tag: "Status",
        title: "Bogført og betalt",
        text: "Hvert kvarter henter Movena status fra Dinero, så I kan se, om fakturaen er bogført, betalt eller krediteret.",
      },
    ],
    promises: [
      {
        title: "I bogfører selv",
        text: "Movena bogfører aldrig en faktura og sender den aldrig til kunden. Det gør I i Dinero.",
      },
      {
        title: "Intet at sætte op",
        text: "Ingen kontoplan, momskoder eller bankkonto. Dinero klarer moms og betalingsbetingelser.",
      },
      {
        title: "Intet bliver slettet",
        text: "Afbryder I forbindelsen, bliver alt liggende, både i Dinero og i Movena.",
      },
    ],
    requirements: [
      "En Movena-konto, hvor I er ejer eller administrator.",
      "Dinero Pro eller Dinero Total.",
    ],
    steps: [
      "Gå til Indstillinger og derefter Integrationer, og tryk \"Forbind Dinero\".",
      "Log ind med jeres Dinero-login, og tryk \"Accept\" for at give Movena adgang.",
      "Tilbage i Movena vælger I firmaet under \"Vælg firma i Dinero\".",
    ],
  },
];

export function getIntegration(slug?: string) {
  return integrations.find((integration) => integration.slug === slug);
}
