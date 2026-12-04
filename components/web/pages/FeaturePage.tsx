"use client";

import type { ReactNode } from "react";
import {
  ArrowRight,
  Box,
  CalendarCheck,
  CalendarDays,
  Check,
  Clock,
  FileCheck2,
  FileSpreadsheet,
  Globe,
  Info,
  Link2,
  Mail,
  MapPin,
  NotebookPen,
  Phone,
  PhoneMissed,
  Play,
  Receipt,
  RefreshCw,
  Share2,
  Smartphone,
  Square,
  Star,
  Timer,
  ToggleRight,
  TriangleAlert,
  Truck,
  Users,
  Warehouse,
  Zap,
} from "lucide-react";
import { Link } from "@/components/web/router";
import {
  AutomationScreen,
  CrewBox,
  Fit,
  FormBuilderScreen,
  FormHeroScreen,
  InvoiceCard,
  InvoiceScreen,
  invoiceRows,
  KanbanColumn,
  LeadCard,
  LeadsScreen,
  LeadTableScreen,
  ListPanel,
  MailsScreen,
  MessageBubble,
  MovesScreen,
  PlanScreen,
  PricingScreen,
  Rooms,
  StatTiles,
  StorageScreen,
  TaskTable,
  TimeScreen,
  WeekStrip,
  type ListSpec,
} from "@/components/web/FeatureMocks";
import { cx } from "@/components/web/Ui";
import { features, getFeature, type Feature, type FeatureKey } from "@/lib/data/features";
import {
  AdminScreen,
  CallbackSection,
  PainCardPicture,
  painPictures,
  PhoneDay,
  type PainPicture,
} from "./HomePage";

/*
  Every feature page has the same chapters, laid out the way Linear's product pages are:
  a header row (title left, text right), a large picture of the app, then cards.
  1. Hero: the feature's own screen of the app.
  2. Kender I det?: one everyday problem, uden and med Movena.
  3. Sådan løser Movena det: three cards in the homepage's section 5 layout.
  4. A second screen of the app on a navy band (not on every page).
  5. "Resten af Movena" and the callback section.
  Claims stay within the feature brief and the homepage copy. The app pictures follow
  screenshots of the real app; names, numbers and dates are the fictional demo account.
*/

type Card = { tag: string; title: string; text: string; visual: ReactNode };

type Content = {
  hero: ReactNode;
  heroWidth?: number;
  problem: { title: string; rest: string; text: string; uden: PainPicture; med: PainPicture };
  solution: { title: string; lead: string };
  cards?: [Card, Card, Card];
  extra?: ReactNode;
  deep?: { title: string; text: string; screen: ReactNode; width?: number };
};

const list = (spec: ListSpec) => <ListPanel spec={spec} />;

const content: Record<FeatureKey, Content> = {
  crm: {
    hero: <LeadsScreen />,
    problem: {
      title: "Kunderne ligger spredt",
      rest: "i indbakker, regneark og notesbøger",
      text: "Prisen står i regnearket, aftalen i en mail og datoen i kalenderen. Når kunden ringer, skal I først finde den nyeste version.",
      uden: painPictures.overview.uden,
      med: painPictures.overview.med,
    },
    solution: {
      title: "Fra forespørgsel til accepteret tilbud",
      lead: "Alle på kontoret ser den samme kunde, de samme tilbud og den samme status.",
    },
    cards: [
      {
        tag: "Kundeoverblik",
        title: "Alt om kunden samlet",
        text: "Kontaktoplysninger, flytninger og historik samlet på kunden. Ingen forespørgsler, der forsvinder i indbakken.",
        visual: list({
          icon: Users,
          title: "Familien Berg · #104",
          aside: { text: "Accepteret", tone: "good" },
          rows: [
            { lead: Phone, main: "Telefon", value: "·· ·· ·· ··" },
            { lead: MapPin, main: "Fra → til", value: "Kbh → Aarhus" },
            { lead: CalendarDays, main: "Flytning", value: "18. sep." },
          ],
        }),
      },
      {
        tag: "Sendte tilbud",
        title: "Se hvem der har sagt ja",
        text: "Se hvilke tilbud der er sendt, og hvilke kunden har accepteret. Kunden godkender digitalt.",
        visual: (
          <KanbanColumn label="TILBUD SENDT" tone="yellow" count={2}>
            <LeadCard name="Jens Madsen" id="131" price="18.900" wish="28. sep." />
            <LeadCard name="Lise Bang" id="133" price="9.750" contacted="Kontaktet i går" />
          </KanbanColumn>
        ),
      },
      {
        tag: "Salgsstatus",
        title: "Følg kunden hele vejen",
        text: "Fra første forespørgsel til accepteret tilbud. Status opdateres automatisk.",
        visual: (
          <StatTiles
            columns={1}
            items={[
              { tone: "new", label: "NY", value: "2" },
              { tone: "contact", label: "KONTAKTET", value: "1" },
              { tone: "sent", label: "TILBUD SENDT", value: "3" },
              { tone: "done", label: "ACCEPTERET", value: "2" },
            ]}
          />
        ),
      },
    ],
    deep: {
      title: "Tilbud ud fra jeres egne priser",
      text: "Beregn tilbuddet ud fra kundens oplysninger og jeres egne priser, og send det til digital godkendelse.",
      screen: <PricingScreen />,
      width: 880,
    },
  },

  opgavestyring: {
    hero: <MovesScreen />,
    problem: {
      title: "Planen ligger i hovedet",
      rest: "og hver ændring kræver en runde opkald",
      text: "Hvem kører hvor, hvornår og i hvilken bil? Når noget ændrer sig, skal alle have besked en ad gangen.",
      uden: painPictures.crew.uden,
      med: painPictures.crew.med,
    },
    solution: {
      title: "Alle kender planen, før dagen starter",
      lead: "Jobs, opgaver, medarbejdere og køretøjer i samme kalender.",
    },
    cards: [
      {
        tag: "Jobs og opgaver",
        title: "Flytninger og besigtigelser samlet",
        text: "Flytninger og opgaver som besigtigelser i samme kalender, så I ser hele dagen og hele ugen.",
        visual: (
          <Fit width={520}>
            <div className="fm-panel">
              <TaskTable
                rows={[
                  { job: "J-133", title: "Besigtigelse", date: "18. sep.", time: "12:00", crew: "Mads K.", status: { text: "Planlagt", tone: "blue" } },
                  { job: "J-129", title: "Nedpakning", date: "14. sep.", time: "09:00", crew: "Sofie O.", status: { text: "Afsluttet", tone: "good" } },
                  { job: "J-135", title: "Besigtigelse", date: "21. sep.", time: "–", crew: "–", status: { text: "Kladde", tone: "plain" } },
                ]}
              />
            </div>
          </Fit>
        ),
      },
      {
        tag: "Mandskab og køretøjer",
        title: "Se hvem der er ledig",
        text: "Fordel medarbejdere, køretøjer og ressourcer til hvert job, og undgå dobbeltbookinger.",
        visual: (
          <CrewBox
            title="Mandskab"
            people={[
              { initials: "SO", name: "Sofie O.", tone: "yellow" },
              { initials: "VL", name: "Viktor L.", tone: "green" },
              { initials: "LP", name: "Lasse P.", tone: "blue" },
            ]}
          />
        ),
      },
      {
        tag: "Planen udgives",
        title: "Fra kladde til medarbejdernes app",
        text: "Kontoret planlægger dagen som en kladde. Medarbejderne får den i appen, når den er udgivet.",
        visual: (
          <div className="fx-stack">
            <WeekStrip />
            {list({
              icon: CalendarCheck,
              title: "Fredag 18. sep.",
              aside: { text: "Udgivet", tone: "good" },
              rows: [
                { lead: "SO", main: "Sofie O.", sub: "#104 · Bil 01" },
                { lead: "JN", main: "Jonas N.", sub: "#119 · Bil 02" },
              ],
              foot: { icon: Smartphone, text: "Sendt til medarbejdernes app", tone: "good" },
            })}
          </div>
        ),
      },
    ],
    deep: {
      title: "Planlæg en flytning på én side",
      text: "Dato, tid, køretøjer og mandskab på én side. Ugen ved siden af viser, hvem der er ledig.",
      screen: <PlanScreen />,
    },
  },

  automationer: {
    hero: <AutomationScreen />,
    problem: {
      title: "I skriver de samme beskeder",
      rest: "til hver eneste kunde",
      text: "Påmindelser, opfølgning og tak for flytningen. Én SMS ad gangen, og nogle bliver aldrig sendt.",
      uden: painPictures.manual.uden,
      med: painPictures.manual.med,
    },
    solution: {
      title: "Beskeder, I ikke selv skal skrive",
      lead: "Til kunderne før og efter flytningen, og til medarbejderne, når planen er klar.",
    },
    cards: [
      {
        tag: "Ingen kopierede beskeder",
        title: "Skrevet én gang, sendt hver gang",
        text: "Kunder og medarbejdere får besked automatisk, uden at nogen skriver den samme tekst igen.",
        visual: list({
          icon: Zap,
          title: "Sendt automatisk i dag",
          rows: [
            { lead: "FB", main: "Familien Berg", sub: "Påmindelse · SMS", pill: { text: "Sendt", tone: "good" } },
            { lead: "TK", main: "Thomas Krog", sub: "Påmindelse · SMS", pill: { text: "Sendt", tone: "good" } },
            { lead: "SO", main: "Sofie O.", sub: "Jobplan · app", pill: { text: "Sendt", tone: "good" } },
          ],
        }),
      },
      {
        tag: "Anmeldelser",
        title: "Kunden bliver spurgt",
        text: "Movena beder kunden om en anmeldelse på e-mail eller SMS efter flytningen.",
        visual: <MessageBubble />,
      },
      {
        tag: "Opfølgning",
        title: "Ingen tilbud bliver glemt",
        text: "Svarer kunden ikke på et tilbud, følger Movena selv op.",
        visual: list({
          icon: RefreshCw,
          title: "Opfølgning på tilbud",
          rows: [
            { lead: "JM", main: "Jens Madsen · #131", sub: "Tilbud sendt 15. sep.", pill: { text: "Fulgt op", tone: "blue" } },
            { lead: "LB", main: "Lise Bang · #133", sub: "Tilbud sendt 14. sep.", pill: { text: "Fulgt op", tone: "blue" } },
            { lead: "FB", main: "Familien Berg · #104", sub: "Tilbud sendt 3. sep.", pill: { text: "Accepteret", tone: "good" } },
          ],
        }),
      },
    ],
    extra: <p className="fx-more">Og meget mere.</p>,
    deep: {
      title: "Hver mail kan slås til og fra",
      text: "Se samlet, hvilke mails kunderne får fra tilbud til flytning, og slå dem til eller fra.",
      screen: <MailsScreen />,
      width: 880,
    },
  },

  oekonomistyring: {
    hero: <InvoiceScreen />,
    problem: {
      title: "Timerne står på sedler",
      rest: "og fakturaerne tastes ind igen",
      text: "Timer på papir, tillæg i hovedet og en liste over, hvem der mangler en faktura. Det tager tid at få det hele til at passe.",
      uden: {
        icon: Receipt,
        title: "Fakturaer · september",
        badge: { text: "Usikkert", tone: "bad" },
        rows: [
          { lead: Receipt, label: "#104 Berg", value: "Sendt?", tone: "warn" },
          { lead: Receipt, label: "#126 Skov", value: "Mangler timer", tone: "bad" },
          { lead: NotebookPen, label: "Timer", value: "på en seddel" },
        ],
        foot: { icon: Clock, text: "Alt tastes ind igen", tone: "bad" },
      },
      med: {
        icon: Receipt,
        title: "Fakturaer · september",
        badge: { text: "Overblik", tone: "good" },
        rows: [
          { lead: Receipt, label: "#104 Berg", value: "Klar" },
          { lead: Receipt, label: "#126 Skov", value: "Klar" },
          { lead: Timer, label: "Timer", value: "fra appen" },
        ],
        foot: { icon: Check, text: "Ingen genindtastning", tone: "good" },
      },
    },
    solution: {
      title: "Fra jobbet til faktura og løn",
      lead: "Det, der sker på jobbet, er grundlaget. Ingen genindtastning.",
    },
    cards: [
      {
        tag: "Fakturaer pr. kunde",
        title: "Se hvad der mangler",
        text: "Se hvad der er faktureret, og hvad der mangler, kunde for kunde.",
        visual: (
          <Fit width={520}>
            <InvoiceCard {...invoiceRows[0]} />
          </Fit>
        ),
      },
      {
        tag: "Fakturagrundlag",
        title: "Klar, når jobbet er slut",
        text: "Når opgaven er afsluttet, er fakturagrundlaget klar. Timer og tillæg følger med fra jobbet.",
        visual: list({
          icon: Receipt,
          title: "Fakturakladde · #104",
          rows: [
            { main: "3 medarbejdere · 4 timer", value: "5.400 kr" },
            { main: "Flyttebil · 25 m³", value: "1.250 kr" },
            { main: "Grundpris og tillæg", value: "5.800 kr" },
            { main: "I alt", value: "12.450 kr", strong: true },
          ],
        }),
      },
      {
        tag: "Lønoverblik",
        title: "Timerne kommer fra appen",
        text: "Medarbejderne starter og stopper tiden i appen. Timerne samles pr. medarbejder, så løn bliver lavet korrekt.",
        visual: list({
          icon: Timer,
          title: "Uge 38",
          rows: [
            { lead: "SO", main: "Sofie O.", value: "36,5 t" },
            { lead: "VL", main: "Viktor L.", value: "34,0 t" },
            { lead: "LP", main: "Lasse P.", value: "29,5 t" },
            { main: "I alt", value: "100,0 t", strong: true },
          ],
        }),
      },
    ],
    deep: {
      title: "Godkend timerne, dag for dag",
      text: "Medarbejdernes timer fra appen samlet pr. dag og pr. uge, klar til at godkende og bruge til løn.",
      screen: <TimeScreen />,
    },
  },

  app: {
    hero: (
      <div
        className="fx-phones"
        role="img"
        aria-label="Movena-appen: medarbejderens dag med opgaver, og ejerens overblik med en notifikation"
      >
        <div className="mv-fphone" aria-hidden="true">
          <PhoneDay />
        </div>
        <div className="mv-fphone mv-fphone-admin" aria-hidden="true">
          <div className="mv-phone">
            <AdminScreen />
          </div>
        </div>
      </div>
    ),
    problem: {
      title: "Jobbets detaljer ligger",
      rest: "på SMS, i mails og på papir",
      text: "Adressen på SMS, inventarlisten i en mail og timerne på en seddel. Og når noget ændrer sig, skal alle ringes op.",
      uden: {
        icon: Smartphone,
        title: "Fredagens job · #104",
        badge: { text: "3 steder", tone: "bad" },
        rows: [
          { lead: MapPin, label: "Adresse", value: "på SMS" },
          { lead: Mail, label: "Inventar", value: "i en mail" },
          { lead: NotebookPen, label: "Timer", value: "på papir" },
        ],
        foot: { icon: PhoneMissed, text: "Ring rundt ved ændringer", tone: "bad" },
      },
      med: {
        icon: Smartphone,
        title: "Fredagens job · #104",
        badge: { text: "I appen", tone: "good" },
        rows: [
          { lead: MapPin, label: "Adresse", value: "Kbh → Aarhus" },
          { lead: FileCheck2, label: "Inventar", value: "på opgaven" },
          { lead: Timer, label: "Timer", value: "startet 08:02" },
        ],
        foot: { icon: Check, text: "Alle ser det samme", tone: "good" },
      },
    },
    solution: {
      title: "Én app til medarbejderen og ejeren",
      lead: "Kontoret og medarbejderne ser de samme oplysninger, uden at nogen skal ringe rundt.",
    },
    cards: [
      {
        tag: "Alt om jobbet",
        title: "Adresser, inventar og tjeklister",
        text: "Medarbejderne ser alle detaljer på mobilen og kan tilføje billeder og noter på opgaven.",
        visual: list({
          icon: Truck,
          title: "Familien Berg · #104",
          sub: "Fredag 08:00–12:00",
          rows: [
            { lead: MapPin, main: "Vesterbro, København", sub: "Fra" },
            { lead: MapPin, main: "Frederiksbjerg, Aarhus", sub: "Til" },
            { lead: Check, main: "Tjekliste", value: "2 af 5" },
          ],
        }),
      },
      {
        tag: "Tidsregistrering",
        title: "Start og stop på jobbet",
        text: "Medarbejderne starter og stopper tiden på opgaven, så løn bliver lavet korrekt.",
        visual: list({
          icon: Timer,
          title: "Tid på #104",
          sub: "Sofie O.",
          rows: [
            { lead: Play, main: "Start", value: "08:02" },
            { lead: Square, main: "Stop", value: "12:14" },
            { main: "På jobbet", value: "4 t 12 min", strong: true },
          ],
        }),
      },
      {
        tag: "Til ejeren",
        title: "Forretningen i lommen",
        text: "Følg med, planlæg, kommunikér og håndtér jobs direkte fra telefonen.",
        visual: (
          <div className="fx-card-phone">
            <div className="mv-phone">
              <AdminScreen />
            </div>
          </div>
        ),
      },
    ],
    deep: {
      title: "Kontoret ser det samme",
      text: "Det, medarbejderne gør i appen, kan kontoret følge med i, flytning for flytning.",
      screen: <MovesScreen />,
    },
  },

  tilbudsformular: {
    hero: <FormBuilderScreen />,
    problem: {
      title: "Forespørgslerne kommer på mail",
      rest: "og skal tastes ind i hånden",
      text: "Kunden skriver en mail, I spørger tilbage efter dato og boligstørrelse, og bagefter taster I det hele ind.",
      uden: {
        icon: Mail,
        title: "Ny mail · Familien Berg",
        badge: { text: "Mangler info", tone: "warn" },
        rows: [
          { lead: CalendarDays, label: "Dato", value: "?", tone: "warn" },
          { lead: Box, label: "Bolig", value: "?", tone: "warn" },
          { lead: MapPin, label: "Adresse", value: "i mailen" },
        ],
        foot: { icon: TriangleAlert, text: "Tastes ind i hånden", tone: "bad" },
      },
      med: {
        icon: FileCheck2,
        title: "Ny forespørgsel · #104",
        badge: { text: "Komplet", tone: "good" },
        rows: [
          { lead: CalendarDays, label: "Dato", value: "18. sep." },
          { lead: Box, label: "Bolig", value: "4 rum · 96 m²" },
          { lead: MapPin, label: "Adresse", value: "Kbh → Aarhus" },
        ],
        foot: { icon: Check, text: "Lander direkte i Movena", tone: "good" },
      },
    },
    solution: {
      title: "En formular, der passer til jer",
      lead: "Fra jeres hjemmeside direkte ind i Movena.",
    },
    cards: [
      {
        tag: "Gratis og kan tilpasses",
        title: "Jeres felter, jeres flytninger",
        text: "Formularen følger med Movena. Tilpas felterne, så den passer til jeres flytninger.",
        visual: list({
          icon: ToggleRight,
          title: "Formularens felter",
          rows: [
            { lead: MapPin, main: "Flytter fra og til", pill: { text: "Vises", tone: "blue" } },
            { lead: CalendarDays, main: "Ønsket flyttedato", pill: { text: "Vises", tone: "blue" } },
            { lead: Box, main: "Boligens størrelse", pill: { text: "Vises", tone: "blue" } },
          ],
        }),
      },
      {
        tag: "Lander i Movena",
        title: "Et nyt lead i Movena",
        text: "Hver forespørgsel bliver til en ny kunde, med alle oplysninger fra formularen.",
        visual: (
          <KanbanColumn label="NY" tone="blue" count={1}>
            <LeadCard name="Familien Berg" id="104" wish="18. sep." phone contacted="Lige nu" />
          </KanbanColumn>
        ),
      },
      {
        tag: "Del den overalt",
        title: "Hjemmeside, opslag og link",
        text: "Sæt formularen ind på jeres hjemmeside, del linket i opslag og annoncer, eller send det direkte til kunder.",
        visual: list({
          icon: Share2,
          title: "Del formularen",
          rows: [
            { lead: Globe, main: "Hjemmeside", sub: "jeresflyttefirma.dk/tilbud" },
            { lead: Share2, main: "Sociale medier", sub: "Facebook og Instagram" },
            { lead: Link2, main: "Direkte link", sub: "Til kunder, der skriver eller ringer" },
          ],
        }),
      },
    ],
    deep: {
      title: "Fra jeres hjemmeside til jeres leads",
      text: "Kunden udfylder formularen, og forespørgslen lander som en ny kunde i Movena.",
      screen: <FormHeroScreen />,
      width: 980,
    },
  },

  salg: {
    hero: <LeadTableScreen />,
    problem: {
      title: "Kunder glider forbi",
      rest: "før I har nået at tale med dem",
      text: "Et opkald, I ikke når at tage. En kunde, der ikke gider skrive en lang mail. En god flytning, som ingen hører om.",
      uden: {
        icon: Phone,
        title: "Denne uge",
        badge: { text: "Tabt", tone: "bad" },
        rows: [
          { lead: PhoneMissed, label: "Opkald", value: "ikke besvaret", tone: "bad" },
          { lead: Mail, label: "Forespørgsel", value: "mangler svar", tone: "warn" },
          { lead: Star, label: "Anmeldelser", value: "ingen spurgt", tone: "warn" },
        ],
        foot: { icon: TriangleAlert, text: "Kunden valgte en anden", tone: "bad" },
      },
      med: {
        icon: Users,
        title: "Denne uge",
        badge: { text: "Nye leads", tone: "good" },
        rows: [
          { lead: FileCheck2, label: "Forespørgsel", value: "via formularen" },
          { lead: RefreshCw, label: "Opfølgning", value: "sendt automatisk" },
          { lead: Star, label: "Anmeldelser", value: "anmodning sendt" },
        ],
        foot: { icon: Check, text: "Flere nye leads i Movena", tone: "good" },
      },
    },
    solution: {
      title: "Tre veje til flere kunder",
      lead: "Tre funktioner i Movena, der er bygget til at skaffe jer flere kunder.",
    },
    extra: <SalesPaths />,
  },

  lagerstyring: {
    hero: <StorageScreen />,
    problem: {
      title: "Hvad står hvor på lageret?",
      rest: "Det ved kun den, der satte det der",
      text: "Et navn på kassen, en liste på kontoret og en kollega, der husker resten. Når kunden ringer, må nogen ud og lede.",
      uden: {
        icon: Warehouse,
        title: "Lager · boks B3",
        badge: { text: "Ukendt", tone: "bad" },
        rows: [
          { lead: Users, label: "Kunde", value: "står på kassen?", tone: "warn" },
          { lead: CalendarDays, label: "Siden", value: "ved ikke", tone: "bad" },
          { lead: FileSpreadsheet, label: "Liste", value: "på kontoret" },
        ],
        foot: { icon: TriangleAlert, text: "Nogen må ud og lede", tone: "bad" },
      },
      med: {
        icon: Warehouse,
        title: "Lager · boks B3",
        badge: { text: "Rum 2", tone: "good" },
        rows: [
          { lead: Users, label: "Kunde", value: "Familien Berg" },
          { lead: CalendarDays, label: "Siden", value: "18. sep." },
          { lead: Box, label: "Placering", value: "Rum 2 · B3" },
        ],
        foot: { icon: Check, text: "Samme kunde i hele Movena", tone: "good" },
      },
    },
    solution: {
      title: "Rum, bokse og kunder",
      lead: "Hver kunde er knyttet til sit rum eller sin boks, og til resten af sagen.",
    },
    cards: [
      {
        tag: "Lageroverblik",
        title: "Alle rum i ét overblik",
        text: "Se hvad der er optaget, og hvad der er ledigt, rum for rum.",
        visual: list({
          icon: Warehouse,
          title: "Opbevaring",
          rows: [
            { lead: Box, main: "Rum 1", value: "4 af 8" },
            { lead: Box, main: "Rum 2", value: "4 af 8" },
            { lead: Box, main: "Rum 3", value: "3 af 8" },
          ],
        }),
      },
      {
        tag: "Kunde på rum eller boks",
        title: "Knyt kunden til boksen",
        text: "Knyt kunden til det rum eller den boks, deres ting står i.",
        visual: (
          <div className="fm-panel fx-pad">
            <Rooms only="Rum 2" />
          </div>
        ),
      },
      {
        tag: "Samme kunde overalt",
        title: "Én kunde i hele Movena",
        text: "Kunden på lageret er den samme som i resten af Movena, med tilbud, flytning og faktura.",
        visual: list({
          icon: Users,
          title: "Familien Berg · #104",
          rows: [
            { lead: FileCheck2, main: "Tilbud", pill: { text: "Accepteret", tone: "good" } },
            { lead: Truck, main: "Flytning", value: "18. sep." },
            { lead: Warehouse, main: "Opbevaring", value: "Rum 2 · B3" },
            { lead: Receipt, main: "Faktura", pill: { text: "Klar", tone: "blue" } },
          ],
        }),
      },
    ],
  },
};

/* The pages alternate which side the navy card sits on, so neighbours don't look the same. */
const mirrored: FeatureKey[] = ["opgavestyring", "oekonomistyring", "tilbudsformular"];

export function FeaturePage({ slug }: { slug: FeatureKey }) {
  const feature = getFeature(slug)!;
  const page = content[feature.slug];

  return (
    <div className={cx("mv-home mv-feature", `fp-${feature.slug}`)} key={feature.slug}>
      <Hero feature={feature} page={page} />
      <Problem problem={page.problem} />
      <Solution page={page} mirror={mirrored.includes(feature.slug)} />
      {page.deep && <Deep deep={page.deep} />}
      <OtherFeatures current={feature.slug} />
      <CallbackSection />
    </div>
  );
}

export function HeadRow({
  eyebrow,
  title,
  children,
  as: Heading = "h2",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  children: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cx("fx-headrow", className)}>
      <div>
        {eyebrow}
        <Heading className={cx(Heading === "h1" ? "mv-h1 fx-h1" : "mv-h2 fx-h2")}>{title}</Heading>
      </div>
      <div className="fx-headrow-side">{children}</div>
    </div>
  );
}

/* ---------- 1. Hero ---------- */

function Hero({ feature, page }: { feature: Feature; page: Content }) {
  const Icon = feature.icon;
  const isApp = feature.slug === "app";
  return (
    <section className={cx("fx-hero is-split", isApp && "is-app")} data-enter>
      <div className="mv-wrap fx-split">
        <div className="fx-split-copy">
          <span className="mv-fkicker">
            <Icon strokeWidth={1.5} aria-hidden="true" /> {feature.shortTitle}
          </span>
          <h1 className="mv-h1 fx-h1">{feature.title}</h1>
          <p className="fx-lead">{feature.lead}</p>
          <div className="mv-hero-links fx-links">
            <Link className="mv-hero-cta" to="/bliv-ringet-op">
              Bliv ringet op <ArrowRight aria-hidden="true" />
            </Link>
            <a className="mv-hero-tel" href="tel:+4550282856">
              +45 50 28 28 56
            </a>
          </div>
        </div>
        {/* The screen runs off the right edge of the window and is cut by the section's bottom. */}
        <div className="fx-split-shot" aria-hidden={isApp ? undefined : "true"}>
          {isApp ? page.hero : <Fit width={960} minZoom={0.5}>{page.hero}</Fit>}
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Kender I det? ---------- */

function Problem({ problem }: { problem: Content["problem"] }) {
  return (
    <section className="fx-problem">
      <div className="mv-wrap">
        <HeadRow
          eyebrow={<span className="fx-eyebrow">Kender I det?</span>}
          title={
            <>
              {problem.title} <span className="fx-grey">{problem.rest}</span>
            </>
          }
        >
          <p className="fx-text">{problem.text}</p>
        </HeadRow>
        <div className="fx-pair" aria-hidden="true">
          <div className="fx-pair-card is-uden">
            <span className="mv-pain-tag">Uden Movena</span>
            <PainCardPicture picture={problem.uden} />
          </div>
          <span className="fx-pair-arrow">
            <ArrowRight strokeWidth={1.5} />
          </span>
          <div className="fx-pair-card is-med">
            <span className="mv-pain-tag">Med Movena</span>
            <PainCardPicture picture={problem.med} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Sådan løser Movena det: the homepage's section 5 layout ---------- */

function Solution({ page, mirror }: { page: Content; mirror: boolean }) {
  return (
    <section className="fx-solution">
      <div className="mv-wrap">
        <HeadRow title={page.solution.title} className="is-big">
          <p className="fx-text">{page.solution.lead}</p>
        </HeadRow>
        {page.cards && (
          <div className={cx("fx-bento", mirror && "is-mirror")}>
            {page.cards.map((card, index) => (
              <article className={cx("fx-card", index === 2 ? "is-dark" : "is-wide")} key={card.title}>
                <div className="fx-card-copy">
                  <span className="mv-tag">{card.tag}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
                <div className="fx-card-visual" aria-hidden="true">
                  {card.visual}
                </div>
              </article>
            ))}
          </div>
        )}
        {page.extra}
      </div>
    </section>
  );
}

/* ---------- 4. A second screen on a navy band ---------- */

function Deep({ deep }: { deep: NonNullable<Content["deep"]> }) {
  return (
    <section className="fx-deep">
      <div className="mv-wrap">
        <HeadRow title={deep.title} className="is-center">
          <p className="fx-text">{deep.text}</p>
        </HeadRow>
        <div className="fx-shot is-dark" aria-hidden="true">
          <Fit width={deep.width ?? 1180}>{deep.screen}</Fit>
        </div>
      </div>
    </section>
  );
}

/* Salg: the three cause-and-effect paths from the brief. */
const paths: Array<{
  icon: typeof Mail;
  label: string;
  to?: string;
  soon?: boolean;
  text: string;
  steps: string[];
}> = [
  {
    icon: Star,
    label: "Automatiseringer",
    to: "/funktioner/automationer",
    text: "Movena beder hver kunde om en anmeldelse efter flytningen.",
    steps: ["Flere anmeldelser", "Mere tillid og synlighed", "Mere omsætning"],
  },
  {
    icon: FileCheck2,
    label: "Tilbudsformular",
    to: "/funktioner/tilbudsformular",
    text: "Kunden kan få et estimat eller tage kontakt, når det passer dem.",
    steps: ["Nemt estimat eller kontakt", "Lavere barriere", "Flere leads"],
  },
  {
    icon: Phone,
    label: "AI Voice Agent",
    soon: true,
    text: "En stemmeassistent, der tager telefonen, når I ikke selv kan.",
    steps: ["Ingen mistede opkald", "Flere leads"],
  },
];

function SalesPaths() {
  return (
    <>
      <ol className="fp-causes">
        {paths.map(({ icon: Icon, label, to, soon, text, steps }) => (
          <li className="fp-cause" key={label}>
            <div className="fp-cause-start">
              <span className="fp-cause-ico">
                <Icon strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span>
                <strong>
                  {to ? <Link to={to}>{label}</Link> : label}
                  {soon && <span className="mv-soon">Kommer snart</span>}
                </strong>
                <small>{text}</small>
              </span>
            </div>
            <div className="fp-cause-steps">
              {steps.map((step, index) => (
                <span className={cx("fp-cause-step", index === steps.length - 1 && "is-result")} key={step}>
                  <ArrowRight aria-hidden="true" />
                  {step}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <p className="mv-fnote">
        <Info strokeWidth={1.5} aria-hidden="true" /> AI Voice Agent er ikke en del af Movena endnu. Vi
        fortæller jer gerne mere, når vi ringer.
      </p>
    </>
  );
}

/* ---------- Shared end of every feature page ---------- */

export function OtherFeatures({ current }: { current?: string }) {
  return (
    <section className="mv-fothers">
      <div className="mv-wrap">
        <h2 className="mv-h2">{current ? "Resten af Movena" : "Alt i Movena"}</h2>
        <ul className="mv-fother-grid">
          {features
            .filter((feature) => feature.slug !== current)
            .map((feature) => {
              const Icon = feature.icon;
              return (
                <li key={feature.slug}>
                  <Link className="mv-fother" to={`/funktioner/${feature.slug}`}>
                    <Icon strokeWidth={1.5} aria-hidden="true" />
                    <span className="mv-fother-title">{feature.shortTitle}</span>
                    <span className="mv-fother-text">{feature.description}</span>
                    <ArrowRight className="mv-fother-go" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          {current && (
            <li>
              <Link className="mv-fother is-cta" to="/bliv-ringet-op">
                <Phone strokeWidth={1.5} aria-hidden="true" />
                <span className="mv-fother-title">Bliv ringet op</span>
                <span className="mv-fother-text">Vi viser jer Movena med en af jeres egne flytninger.</span>
                <ArrowRight className="mv-fother-go" aria-hidden="true" />
              </Link>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

