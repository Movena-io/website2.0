import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  CalendarRange,
  ChartNoAxesCombined,
  CreditCard,
  FileCheck2,
  Smartphone,
  UsersRound,
  Workflow,
} from "lucide-react";

/*
  The eight feature pages. Every claim here comes from the feature brief
  (plans/movena-redesign.md, "Feature data") or from copy already on the homepage.
  Nothing else is promised: no figures, no features the brief does not name.
*/

export type FeatureKey =
  | "crm"
  | "opgavestyring"
  | "automationer"
  | "oekonomistyring"
  | "app"
  | "tilbudsformular"
  | "salg"
  | "lagerstyring";

export type Feature = {
  slug: FeatureKey;
  oldSlugs: string[];
  shortTitle: string;
  /** The page's h1. */
  title: string;
  /** One line for the menu, the footer and the "rest of Movena" cards. */
  description: string;
  /** The hero's lead. */
  lead: string;
  icon: LucideIcon;
  points: Array<{ title: string; text: string }>;
};

export const features: Feature[] = [
  {
    slug: "crm",
    oldSlugs: ["crm-leadstyring"],
    shortTitle: "CRM",
    title: "Alle jeres kunder og tilbud ét sted",
    description: "Kundeoverblik, sendte tilbud og salgsstatus samlet.",
    lead: "Se hver kunde, de tilbud I har sendt, og hvor langt kunden er nået. Uden at lede i indbakker og regneark.",
    icon: UsersRound,
    points: [
      {
        title: "Kundeoverblik",
        text: "Kontaktoplysninger, flytninger og historik samlet på kunden.",
      },
      {
        title: "Sendte tilbud",
        text: "Se hvilke tilbud der er sendt, og hvilke kunden har accepteret.",
      },
      {
        title: "Salgsstatus",
        text: "Følg kunden fra første forespørgsel til accepteret tilbud.",
      },
    ],
  },
  {
    slug: "opgavestyring",
    oldSlugs: ["planlaegning-dispatch", "crew-biler"],
    shortTitle: "Opgavestyring",
    title: "Planlæg jobs og opgaver med et samlet overblik",
    description: "Jobs, opgaver og planlægning i én kalender.",
    lead: "Fordel medarbejdere, køretøjer og ressourcer til hvert job, med overblik over hele ugen.",
    icon: CalendarRange,
    points: [
      {
        title: "Jobs og opgaver",
        text: "Flytninger og opgaver som besigtigelser i samme kalender.",
      },
      {
        title: "Samlet overblik",
        text: "Se dagens og ugens plan, medarbejdere og køretøjer i ét overblik.",
      },
      {
        title: "Planen udgives",
        text: "Kontoret planlægger dagen som en kladde. Medarbejderne får den i appen, når den er udgivet.",
      },
    ],
  },
  {
    slug: "automationer",
    oldSlugs: ["kundekommunikation"],
    shortTitle: "Automationer",
    title: "Beskederne sender sig selv",
    description: "Automatiske beskeder, anmeldelser og opfølgning.",
    lead: "Ingen kopierede beskeder til kunder og medarbejdere. Movena sender dem automatisk, når noget sker i flytningen.",
    icon: Workflow,
    points: [
      {
        title: "Ingen kopierede beskeder",
        text: "Kunder og medarbejdere får besked automatisk, uden at nogen skriver den samme tekst igen.",
      },
      {
        title: "Anmeldelser",
        text: "Movena beder kunden om en anmeldelse på e-mail eller SMS efter flytningen.",
      },
      {
        title: "Opfølgning",
        text: "Svarer kunden ikke, følger Movena selv op.",
      },
    ],
  },
  {
    slug: "oekonomistyring",
    oldSlugs: ["betaling-fakturering", "rapportering-analyse"],
    shortTitle: "Økonomistyring",
    title: "Fakturaer pr. kunde og overblik over løn",
    description: "Fakturaer pr. kunde og medarbejdernes løn.",
    lead: "Når opgaven er afsluttet, er fakturagrundlaget klar. Og timerne fra appen giver et overblik over medarbejdernes løn.",
    icon: CreditCard,
    points: [
      {
        title: "Fakturaer pr. kunde",
        text: "Se hvad der er faktureret, og hvad der mangler, kunde for kunde.",
      },
      {
        title: "Fakturagrundlaget er klar",
        text: "Timer og tillæg følger med fra jobbet, uden genindtastning.",
      },
      {
        title: "Lønoverblik",
        text: "Timer registreret i appen samles pr. medarbejder, så løn bliver lavet korrekt.",
      },
    ],
  },
  {
    slug: "app",
    oldSlugs: [],
    shortTitle: "App",
    title: "Hele jobbet på telefonen",
    description: "Medarbejdere ser alt om jobbet. Ejere planlægger på farten.",
    lead: "Medarbejderne ser alle detaljer om jobbet. Ejere og administratorer planlægger og arbejder, også når de ikke sidder ved computeren.",
    icon: Smartphone,
    points: [
      {
        title: "Alt om jobbet",
        text: "Adresser, aftaler, inventar, noter og tjeklister på mobilen.",
      },
      {
        title: "Tidsregistrering",
        text: "Medarbejderne starter og stopper tiden på opgaven, så løn bliver lavet korrekt.",
      },
      {
        title: "Til ejeren",
        text: "Følg med, planlæg, kommunikér og håndtér jobs direkte fra telefonen.",
      },
    ],
  },
  {
    slug: "tilbudsformular",
    oldSlugs: ["tilbud"],
    shortTitle: "Tilbudsformular",
    title: "En gratis tilbudsformular til jeres hjemmeside",
    description: "Gratis, kan tilpasses og lander direkte i Movena.",
    lead: "Formularen er gratis og kan tilpasses. Sæt den ind på jeres hjemmeside eller del den på sociale medier. Det, kunden udfylder, lander direkte i Movena.",
    icon: FileCheck2,
    points: [
      { title: "Gratis", text: "Formularen følger med Movena." },
      { title: "Kan tilpasses", text: "Tilpas felterne, så formularen passer til jeres flytninger." },
      { title: "Lander i Movena", text: "Hver forespørgsel bliver til et nyt lead i Movena." },
    ],
  },
  {
    slug: "salg",
    oldSlugs: [],
    shortTitle: "Salg",
    title: "Flere leads og mere omsætning",
    description: "Sådan giver Movena jer flere leads og mere salg.",
    lead: "Movena er ikke kun drift. Flere af funktionerne er bygget til at skaffe jer flere kunder. Sådan hænger det sammen.",
    icon: ChartNoAxesCombined,
    points: [],
  },
  {
    slug: "lagerstyring",
    oldSlugs: [],
    shortTitle: "Lagerstyring",
    title: "Overblik over lageret, rum for rum",
    description: "Lageroverblik og kunder knyttet til rum og bokse.",
    lead: "Se hvad der står hvor på jeres lager, og knyt en kunde til et bestemt rum eller en bestemt boks.",
    icon: Boxes,
    points: [
      { title: "Lageroverblik", text: "Alle rum og bokse samlet i ét overblik." },
      { title: "Kunde på rum eller boks", text: "Knyt kunden til det rum eller den boks, deres ting står i." },
      {
        title: "Samme kunde overalt",
        text: "Kunden på lageret er den samme som i resten af Movena.",
      },
    ],
  },
];

export function getFeature(slug?: string) {
  return features.find((feature) => feature.slug === slug);
}

export const legacyFeatureRedirects = features.flatMap((feature) =>
  feature.oldSlugs.map((oldSlug) => ({ oldSlug, slug: feature.slug })),
);
