/* "Hvorfor vælge Movena?" on the homepage and Om os. */

export type ReasonIconName = "industry" | "influence" | "onboarding" | "care" | "improve" | "research";

export const reasons: Array<{ title: string; text: string; icon: ReasonIconName }> = [
  {
    title: "Bygget til flyttebranchen",
    text: "Movena er udviklet specifikt til flyttefirmaers arbejdsgange, ikke ligesom et generisk system.",
    icon: "industry",
  },
  {
    title: "I får indflydelse",
    text: "Jeres erfaringer og ønsker er med til at afgøre, hvilke funktioner vi bygger som det næste.",
    icon: "influence",
  },
  {
    title: "Nemt at starte",
    text: "Vi hjælper med opsætning og onboarding, så systemet passer til jeres forretning fra første dag.",
    icon: "onboarding",
  },
  {
    title: "En partner, der kender jer",
    text: "Vi lærer jeres behov at kende og prioriterer løsninger, der skaber reel værdi for jer i hverdagen.",
    icon: "care",
  },
  {
    title: "Vi vokser med jer",
    text: "Vi tilføjer løbende nye funktioner og forbedrer Movena i takt med branchen og jeres behov.",
    icon: "improve",
  },
  {
    title: "Altid tæt på branchen",
    text: "Vi undersøger konstant nye måder at gøre flyttefirmaer mere effektive og konkurrencedygtige.",
    icon: "research",
  },
];
