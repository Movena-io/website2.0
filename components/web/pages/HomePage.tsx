"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  FileCheck2,
  FileSpreadsheet,
  Home,
  Inbox,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  MessageSquareText,
  MousePointer2,
  NotebookPen,
  PhoneMissed,
  Receipt,
  Smartphone,
  TriangleAlert,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { Link } from "@/components/web/router";
import { CallbackForm } from "@/components/web/Forms";
import { reasons, type ReasonIconName } from "@/lib/data/reasons";
import { nicolai } from "@/lib/data/testimonials";
import { Walkthrough } from "@/components/web/Walkthrough";
import { HeroDashboard } from "@/components/web/HeroDashboard";
import { cx } from "@/components/web/Ui";

const walkthrough = [
  {
    label: "Forespørgsel",
    title: "En ny kunde lander direkte i Movena",
    kind: "request" as const,
    text: "Alle jeres henvendelser bliver samlet et sted i Movena. Har I kunden i røret, kan I også nemt manuelt oprette dem.",
    points: [
      "Kundedata samlet fra start",
      "Ansvarlig og næste skridt er synligt",
      "Ingen leads mellem to indbakker",
    ],
  },
  {
    label: "Tilbud",
    title: "Tilbudsprocessen gjort nemmere",
    kind: "quote" as const,
    text: "Beregn tilbuddet til kunden baseret på deres oplysninger og jeres egne priser, og send det til digital godkendelse, som de kan acceptere.",
    points: [
      "Genbrug jeres bedste skabeloner",
      "Kunden godkender digitalt",
      "Status opdateres automatisk",
    ],
  },
  {
    label: "Planlægning",
    title: "Planlæg jobs med et samlet overblik",
    kind: "planning" as const,
    text: "Fordel medarbejdere, køretøjer, ressourcer og andet til hvert job nemmere med et samlet overblik over det hele.",
    points: [
      "Undgå ressourcekonflikter",
      "Se hele ugen i ét overblik",
      "Ændringer deles med det samme",
    ],
  },
  {
    label: "Jobbet",
    title: "Medarbejderne får alt på appen",
    kind: "job" as const,
    text: "Medarbejderne ser adresser, aftaler, inventar, noter og tjeklister på mobilen og kan timeregistrere, så løn bliver lavet korrekt.",
    points: [
      "Samme information på kontor og mobil",
      "Billeder og noter på opgaven",
      "Live status, uden at nogen skal ringe rundt",
    ],
  },
  {
    label: "Faktura",
    title: "Fakturagrundlaget er klar",
    kind: "invoice" as const,
    text: "Når opgaven er afsluttet, er fakturagrundlaget klar.",
    points: [
      "Timer og tillæg følger med",
      "Fakturakladde uden genindtastning",
      "Se hvad der er faktureret, og hvad der mangler",
    ],
  },
];

const rotatingWords = ["forespørgsler", "tilbud", "flytninger", "fakturering"];

const faqs = [
  [
    "Er det nemt at komme i gang med?",
    "Ja. Vi starter med et opstartsmøde, hvor vi sætter jeres priser, køretøjer og medarbejdere op sammen med jer. Og I har direkte linje til os hele vejen.",
  ],
  [
    "Er Movena kun til store flyttefirmaer?",
    "Nej. Movena er bygget til professionelle flyttefirmaer, uanset om I er en håndfuld medarbejdere eller har mange biler på vejen.",
  ],
  [
    "Kan medarbejderne bruge Movena på mobilen?",
    "Ja. Medarbejderne har en app med dagens opgaver, start og stop af tid, billeder og vagtplan. Ejere og administratorer kan også sende forslag til besigtigelse fra telefonen.",
  ],
  [
    "Hvad koster det?",
    "Prisen afhænger af, hvor mange I er. Den gennemgår vi med jer, når vi ringer jer op. Der er ingen binding.",
  ],
  [
    "Hvordan virker planlægningen?",
    "Kontoret planlægger dagen som en kladde og udgiver den, når den er klar. Medarbejderne ser først planen, når den er udgivet, og får den direkte i appen.",
  ],
  [
    "Hvad sker der med vores nuværende data?",
    "Jeres data er jeres. På opstartsmødet sætter vi priser, køretøjer og medarbejdere op sammen med jer, så I er klar fra første dag.",
  ],
  [
    "Hvilken hjælp får vi undervejs?",
    "I har direkte linje til os, der har bygget Movena. Vi er tre, og vi tager telefonen selv. Support er på dansk og engelsk.",
  ],
];

export function HomePage() {
  return (
    <div className="mv-home">
      <Hero />
      <ProofBand />
      <PainSection />
      <Walkthrough steps={walkthrough}>
        <DemoVideo />
      </Walkthrough>
      <ValueSection />
      <ReasonsSection />
      <FaqSection />
      <CallbackSection />
    </div>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setWordIndex((index) => (index + 1) % rotatingWords.length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="mv-hero has-phone" data-enter>
      <div className="mv-wrap mv-hero-copy">
        <h1 className="mv-h1">
          <span className="mv-h1-line">Hvor flyttefirmaer styrer</span>{" "}
          <span className="mv-h1-line">
            deres{" "}
            <span className="mv-rotator" aria-live="off">
              <span key={rotatingWords[wordIndex]}>{rotatingWords[wordIndex]}</span>
            </span>
          </span>
        </h1>
        <div className="mv-hero-sub">
          <p className="mv-hero-lead">Software til flyttefirmaer, som ønsker alt samlet ét sted.</p>
          <div className="mv-hero-links">
            <Link className="mv-hero-cta" to="/bliv-ringet-op">
              Bliv ringet op <ArrowRight aria-hidden="true" />
            </Link>
            <a className="mv-hero-tel" href="tel:+4550282856">
              +45 50 28 28 56
            </a>
          </div>
        </div>
      </div>
      <div className="mv-hero-stage">
        <div className="mv-wrap">
          <div className="mv-hero-desktop">
            <HeroDashboard />
            <div className="mv-hero-phone" aria-hidden="true">
              <PhoneDay />
            </div>
          </div>
          <div className="mv-hero-mobile" aria-hidden="true">
            <PhoneDay />
          </div>
        </div>
      </div>
    </section>
  );
}

const phoneJobs = [
  {
    time: "08:00–12:00",
    id: "J-104",
    kind: "Flytning",
    icon: ClipboardList,
    title: "Familien Berg · #104",
    sub: null as string | null,
    from: "Vesterbro, København",
    to: "Frederiksbjerg, Aarhus",
    crew: ["SO", "VL"],
  },
  {
    time: "13:00–15:00",
    id: "J-133",
    kind: "Opgave",
    icon: CalendarDays,
    title: "Besigtigelse",
    sub: "Lise Bang · #133",
    from: "Østerbro, København",
    to: "Hellerup",
    crew: ["LP", "SO"],
  },
];

/** The crew app's "I dag" screen, laid out like the real Movena app. */
export function PhoneDay() {
  return (
    <div className="mv-phone">
      <div className="mv-phone-screen">
        <div className="mv-phone-status">
          <span>07:58</span>
          <span className="mv-phone-signal">
            <i />
            <i />
            <i />
            <b>5G</b>
          </span>
        </div>
        <div className="mv-phone-scroll">
          <div className="mv-pday">
            <div className="mv-pday-top">
              <strong>Fredag</strong>
              <span>
                18. september <ChevronDown strokeWidth={1.5} />
              </span>
            </div>
            <div className="mv-pday-foot">
              <span>1 flytning · 1 opgave</span>
              <span className="mv-pill">Gå til i dag</span>
            </div>
          </div>
          {phoneJobs.map((job) => (
            <div className="mv-pjob" key={job.id}>
              <div className="mv-pjob-top">
                <span className="mv-pjob-time">{job.time}</span>
                <span className="mv-pjob-meta">
                  {job.id}
                  <span>
                    <job.icon strokeWidth={1.5} /> {job.kind}
                  </span>
                </span>
              </div>
              <span className="mv-pjob-title">{job.title}</span>
              {job.sub && <span className="mv-pjob-sub">{job.sub}</span>}
              <div className="mv-pjob-route">
                <span>
                  <i className="mv-route-dot" /> {job.from}
                </span>
                <span className="mv-route-gap" />
                <span>
                  <MapPin strokeWidth={1.5} /> {job.to}
                </span>
              </div>
              <div className="mv-pjob-crew">
                <span className="mv-avatars">
                  {job.crew.map((initials) => (
                    <span key={initials} className={cx(initials === "SO" && "is-me")}>
                      {initials}
                    </span>
                  ))}
                </span>
                <span className="mv-pjob-role">
                  <b>Dig</b> · Flyttemand
                </span>
                <ChevronRight strokeWidth={1.5} />
              </div>
              <span className="mv-pjob-btn">
                <AlertCircle strokeWidth={1.5} /> Indberet tid
              </span>
            </div>
          ))}
        </div>
        <div className="mv-phone-tabs">
          <span className="is-on">
            <Home strokeWidth={1.5} /> I dag
          </span>
          <span>
            <CalendarDays strokeWidth={1.5} /> Vagtplan
          </span>
          <span>
            <Menu strokeWidth={1.5} /> Menu
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Proof: customer quotes ---------- */

/* The quote cards rise into view one after the other, and their contents follow a moment
   later. Only opacity and transform move. Nothing is hidden without JavaScript or under
   reduced motion, and a band that is already on screen when the page loads stays as it is. */
function useProofEntry(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>(".mv-proof-figure"));
    const head = root.querySelector<HTMLElement>(".mv-proof-head .mv-h2");
    if (!cards.length || root.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
    const parts = cards.flatMap((card) =>
      Array.from(card.querySelectorAll<HTMLElement>(".mv-proof-side, .mv-proof-quote")),
    );
    const all = [head, ...cards, ...parts].filter(Boolean) as HTMLElement[];
    all.forEach((el) => (el.style.opacity = "0"));

    const play = () => {
      const run = (el: HTMLElement, from: string, delay: number, duration: number) =>
        el.animate(
          [
            { opacity: 0, transform: from },
            { opacity: 1, transform: "none" },
          ],
          { duration, delay, easing: ease, fill: "backwards" },
        );
      all.forEach((el) => (el.style.opacity = ""));
      if (head) run(head, "translateY(16px)", 0, 600);
      cards.forEach((card, index) => {
        const start = 120 + index * 160;
        run(card, "translateY(48px) scale(0.97)", start, 900);
        card.querySelectorAll<HTMLElement>(".mv-proof-side, .mv-proof-quote").forEach((part, i) => {
          run(part, "translateY(16px)", start + 220 + i * 110, 700);
        });
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.2 },
    );
    observer.observe(cards[0]);
    return () => {
      observer.disconnect();
      all.forEach((el) => (el.style.opacity = ""));
    };
  }, [rootRef]);
}

export function ProofBand({ withNicolai = true }: { withNicolai?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  useProofEntry(rootRef);
  return (
    <section className="mv-proof" aria-labelledby="mv-proof-title" ref={rootRef}>
      <div className="mv-wrap mv-proof-grid">
        <div className="mv-proof-head">
          <h2 className="mv-h2" id="mv-proof-title">Derfor vælger danske flyttefirmaer Movena</h2>
        </div>
        <div className={cx("mv-proof-card", withNicolai && "has-two")}>
          <figure className="mv-proof-figure">
            <blockquote className="mv-proof-quote">
              <p>
                “Et helt år med dårlige og besværlige systemer. Med Movena har vi endelig fundet
                det, vi ledte efter.”
              </p>
            </blockquote>
            <figcaption className="mv-proof-side">
              <span className="mv-proof-logos">
                <a
                  className="mv-proof-logo-link"
                  href="https://rh-flyt.dk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="R&H Flyt & Transport (åbner i et nyt vindue)"
                >
                  <img className="mv-logo-rh" src="/brand/kunder/rh-flyt-transport.svg" alt="" />
                </a>
                <a
                  className="mv-athene mv-proof-logo-link"
                  href="https://athene-flyttefirma.dk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Athene Flyttefirma (åbner i et nyt vindue)"
                >
                  <img className="mv-logo-athene" src="/brand/kunder/athene-flyttefirma.png" alt="" />
                  <span className="mv-athene-word" aria-hidden="true">
                    Athene Flyttefirma
                  </span>
                </a>
              </span>
              <span className="mv-proof-who">
                <span className="mv-proof-name">Henning</span>
                <span>
                  Ejer af{" "}
                  <a
                    className="mv-proof-company"
                    href="https://rh-flyt.dk/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    R&amp;H Flyt &amp; Transport
                  </a>{" "}
                  og{" "}
                  <a
                    className="mv-proof-company"
                    href="https://athene-flyttefirma.dk/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Athene Flyttefirma
                  </a>
                </span>
              </span>
            </figcaption>
          </figure>
          {withNicolai && <NicolaiFigure />}
        </div>
      </div>
    </section>
  );
}


export function NicolaiWho() {
  return (
    <>
      <span className="mv-proof-logos">
        <a
          className="mv-proof-logo-link"
          href={nicolai.url}
          target="_blank"
          rel="noopener"
          aria-label="De Skaldede Flyttemænd (åbner i et nyt vindue)"
        >
          <img className="mv-logo-dsf" src="/brand/kunder/de-skaldede-flyttemaend.png" alt="" />
        </a>
      </span>
      <span className="mv-proof-who">
        <span className="mv-proof-name">{nicolai.name}</span>
        <span>
          {nicolai.role}{" "}
          <a className="mv-proof-company" href={nicolai.url} target="_blank" rel="noopener">
            {nicolai.company}
          </a>
        </span>
      </span>
    </>
  );
}

function NicolaiFigure() {
  const [open, setOpen] = useState(false);
  /* The first sentence never moves; "Vis mere" only adds the rest under it. */
  const rest = nicolai.bandParagraphs.slice(1);

  return (
    <figure className="mv-proof-figure mv-proof-next">
      <div className="mv-proof-quote">
        <blockquote>
          <p>
            “{nicolai.teaser}
            {!open && "”"}
          </p>
          <div className="mv-proof-more" id="nicolai-more" hidden={!open}>
            {rest.map((text, index) => (
              <p key={index}>
                {text}
                {index === rest.length - 1 && "”"}
              </p>
            ))}
          </div>
        </blockquote>
        <button
          type="button"
          className="mv-proof-toggle"
          aria-expanded={open}
          aria-controls="nicolai-more"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Vis mindre" : "Vis mere"}
          <ChevronDown strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <figcaption className="mv-proof-side">
        <NicolaiWho />
      </figcaption>
    </figure>
  );
}

/* ---------- Pain: each problem shown without and with Movena ---------- */

// Where "Se løsningen" goes for each problem. Point these at the solution pages when they exist.
const solutionLinks = {
  crew: "/funktioner/opgavestyring",
  manual: "/funktioner/automationer",
  overview: "/funktioner/crm",
} as const;

type PainKind = keyof typeof solutionLinks;
type Tone = "bad" | "warn" | "good" | "plain";

export type PainPicture = {
  icon: typeof CalendarDays;
  title: string;
  badge: { text: string; tone: Tone };
  rows: Array<{ lead: typeof CalendarDays | string; label: string; value: string; tone?: Tone }>;
  foot: { icon: typeof CalendarDays; text: string; tone: Tone };
};

// The same picture twice: the "uden" and "med" versions show the same thing, so the
// difference is the only thing that changes. Fictional demo data.
export const painPictures: Record<PainKind, { uden: PainPicture; med: PainPicture }> = {
  crew: {
    uden: {
      icon: CalendarDays,
      title: "Fredagens hold",
      badge: { text: "1 konflikt", tone: "bad" },
      rows: [
        { lead: "JS", label: "Jens", value: "Bil ?", tone: "warn" },
        { lead: "AL", label: "Ali", value: "Bil 02" },
        { lead: "SO", label: "Sofie", value: "Bil 02 · dobbeltbooket", tone: "bad" },
      ],
      foot: { icon: PhoneMissed, text: "Ring rundt til alle tre", tone: "bad" },
    },
    med: {
      icon: CalendarDays,
      title: "Fredagens hold",
      badge: { text: "Udgivet", tone: "good" },
      rows: [
        { lead: "JS", label: "Jens", value: "Bil 01" },
        { lead: "AL", label: "Ali", value: "Bil 02" },
        { lead: "SO", label: "Sofie", value: "Bil 03" },
      ],
      foot: { icon: Smartphone, text: "Sendt til alles app", tone: "good" },
    },
  },
  manual: {
    uden: {
      icon: MessageSquare,
      title: "Påmindelser til fredag",
      badge: { text: "11 mangler", tone: "bad" },
      rows: [
        { lead: MessageSquare, label: "Familien Berg", value: "Skrevet i hånden" },
        { lead: MessageSquare, label: "Thomas Krog", value: "Skrevet i hånden" },
        { lead: Clock, label: "Hanne Fog", value: "Ikke sendt endnu", tone: "warn" },
      ],
      foot: { icon: Clock, text: "12 af 23 sendt, én ad gangen", tone: "bad" },
    },
    med: {
      icon: MessageSquare,
      title: "Påmindelser til fredag",
      badge: { text: "Automatisk", tone: "good" },
      rows: [
        { lead: Zap, label: "Familien Berg", value: "Sendt automatisk" },
        { lead: Zap, label: "Thomas Krog", value: "Sendt automatisk" },
        { lead: Zap, label: "Hanne Fog", value: "Sendt automatisk" },
      ],
      foot: { icon: Check, text: "23 af 23 sendt, 1 dag før", tone: "good" },
    },
  },
  overview: {
    uden: {
      icon: Users,
      title: "Familien Berg · #104",
      badge: { text: "4 steder", tone: "bad" },
      rows: [
        { lead: FileSpreadsheet, label: "Pris", value: "i regnearket" },
        { lead: Mail, label: "Aftale", value: "i en mail" },
        { lead: CalendarDays, label: "Dato", value: "i kalenderen" },
        { lead: NotebookPen, label: "Adresse", value: "i notesbogen" },
      ],
      foot: { icon: TriangleAlert, text: "Hvem har den nyeste version?", tone: "bad" },
    },
    med: {
      icon: Users,
      title: "Familien Berg · #104",
      badge: { text: "Ét sted", tone: "good" },
      rows: [
        { lead: Receipt, label: "Pris", value: "12.450 kr." },
        { lead: FileCheck2, label: "Aftale", value: "Godkendt" },
        { lead: CalendarDays, label: "Dato", value: "18. sep." },
        { lead: MapPin, label: "Adresse", value: "Kbh → Aarhus" },
      ],
      foot: { icon: Check, text: "Alle ser det samme", tone: "good" },
    },
  },
};

export function PainCardPicture({ picture }: { picture: PainPicture }) {
  const { icon: Icon, title, badge, rows, foot } = picture;
  const Foot = foot.icon;
  return (
    <div className="mv-pv mv-pv-card">
      <span className="mv-pv-head">
        <Icon strokeWidth={1.5} /> {title}
        <b className={cx("mv-pv-badge", `is-${badge.tone}`)}>{badge.text}</b>
      </span>
      {rows.map(({ lead: Lead, label, value, tone }) => (
        <span className="mv-pv-row" key={label}>
          {typeof Lead === "string" ? (
            <span className="mv-pv-avatar">{Lead}</span>
          ) : (
            <span className="mv-pv-ico">
              <Lead strokeWidth={1.5} />
            </span>
          )}
          {label}
          <em className={cx(tone && `is-${tone}`)}>{value}</em>
        </span>
      ))}
      <span className={cx("mv-pv-foot", `is-${foot.tone}`)}>
        <Foot strokeWidth={1.5} /> {foot.text}
      </span>
    </div>
  );
}

const pains: Array<{ kind: PainKind; title: string; text: string }> = [
  {
    kind: "crew",
    title: "I holder styr på medarbejderne i hånden",
    text: "Hvem kører hvor, hvornår og i hvilken bil? Planen ligger på en tavle eller i hovedet, og når noget ændrer sig, skal alle have besked en ad gangen.",
  },
  {
    kind: "manual",
    title: "I bruger meget tid på manuelt arbejde",
    text: "I sender SMS'er ud til hver enkelt kunde, laver tilbud i hånden og taster de samme oplysninger ind flere gange. Det er opgaver, som burde kunne blive gjort smartere og hurtigere.",
  },
  {
    kind: "overview",
    title: "I mangler et bedre overblik",
    text: "Planlægning, kommunikation med kunder og medarbejdere er alt sammen over det hele, og I mangler ét samlet overblik.",
  },
];

function PainSection() {
  const [withMovena, setWithMovena] = useState(true);
  return (
    <section className={cx("mv-pain", withMovena && "is-with")}>
      <div className="mv-wrap">
        <div className="mv-pain-head">
          <h2 className="mv-h2 mv-pain-title">
            I knokler hver dag, <span>men virksomheden vokser ikke</span>
          </h2>
          <div className="mv-toggle" role="group" aria-label="Vis hverdagen">
            <button type="button" aria-pressed={withMovena} onClick={() => setWithMovena(true)}>
              Med Movena
            </button>
            <button type="button" aria-pressed={!withMovena} onClick={() => setWithMovena(false)}>
              Uden Movena
            </button>
          </div>
        </div>
        <ul className="mv-pain-grid">
          {pains.map((pain) => (
            <li className="mv-pain-card" key={pain.kind}>
              <div className="mv-pain-visual" aria-hidden="true">
                <div className="mv-pain-before">
                  <span className="mv-pain-tag">Uden Movena</span>
                  <PainCardPicture picture={painPictures[pain.kind].uden} />
                </div>
                <div className="mv-pain-after">
                  <span className="mv-pain-tag">Med Movena</span>
                  <PainCardPicture picture={painPictures[pain.kind].med} />
                </div>
              </div>
              <div className="mv-pain-copy">
                <h3>{pain.title}</h3>
                <p>{pain.text}</p>
                <Link className="mv-pain-link" to={solutionLinks[pain.kind]}>
                  Se løsningen <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
     </div>
    </section>
  );
}

// The demo video (43 s, no sound). It plays muted while it is on screen and pauses when
// it leaves, never by itself under reduced motion. Replace the file to update it.
const DEMO_VIDEO_SRC = "/video/movena-demo.mp4";
const DEMO_VIDEO_POSTER = "/video/movena-demo-poster.jpg";

function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  if (!DEMO_VIDEO_SRC) return null;
  return (
    <div className="mv-wrap mv-video">
      <div className="mv-video-head">
        <h3 className="mv-video-title">Se hele flowet på under ét minut</h3>
        <p>Fra den første forespørgsel til den betalte faktura.</p>
      </div>
      <div className="mv-video-frame">
        <video
          ref={ref}
          controls
          muted
          loop
          playsInline
          preload="metadata"
          src={DEMO_VIDEO_SRC}
          poster={DEMO_VIDEO_POSTER}
          aria-label="Video: Movena fra forespørgsel og tilbud til planlægning, flyttedag, faktura og betaling"
        />
      </div>
    </div>
  );
}

/* ---------- Value ---------- */

const hubParts = [
  { name: "Leads", detail: "Ny forespørgsel fra hjemmesiden", icon: Inbox },
  { name: "Tilbud", detail: "Familien Berg har accepteret tilbuddet", icon: FileCheck2 },
  { name: "Planlægning", detail: "Planen for fredag er udgivet", icon: CalendarCheck2 },
  { name: "Medarbejdere", detail: "3 medarbejdere tildelt #104", icon: Users },
  { name: "Jobs", detail: "4 timer registreret på jobbet", icon: ClipboardList },
  { name: "Fakturering", detail: "Fakturagrundlaget er klar", icon: Receipt },
];

// Chip centres in the 400 x 240 diagram, in the same order as hubParts.
const hubPoints = [
  [70, 40],
  [200, 22],
  [330, 40],
  [70, 200],
  [200, 218],
  [330, 200],
];

const flows = [
  { title: "Lead oprettet", text: "Automatisk fra hjemmeside", icon: MousePointer2 },
  { title: "Tilbud godkendt", text: "Kunden accepterede digitalt", icon: FileCheck2 },
  { title: "Job afsluttet", text: "Faktura er klar", icon: Check },
  { title: "Jobplan sendt", text: "Automatisk besked til medarbejdere", icon: CalendarDays },
  { title: "Ny anmeldelse", text: "Kunden udfyldt fra email", icon: MessageSquareText },
  { title: "Påmindelse sendt", text: "1 dag før flytning", icon: Check },
];

function Hub() {
  const [active, setActive] = useState(1);
  const part = hubParts[active];
  return (
    <div className="mv-hub-wrap">
      <div className="mv-hub">
        <svg className="mv-hub-lines" viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true">
          {hubPoints.map(([x, y], index) => (
            <g key={index} className={cx(index === active && "is-active")}>
              <path d={`M200 120 L${x} ${y}`} />
            </g>
          ))}
        </svg>
        <span className="mv-hub-core" aria-hidden="true">
          <img src="/brand/movena-mark-inverse.png" alt="" />
        </span>
        {hubParts.map((item, index) => (
          <button
            type="button"
            key={item.name}
            className={cx("mv-hub-chip", `mv-hub-chip-${index}`, index === active && "is-active")}
            aria-pressed={index === active}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="mv-hub-detail" aria-live="polite">
        <span className="mv-hub-detail-icon">
          <part.icon strokeWidth={1.5} />
        </span>
        <span key={part.name} className="mv-hub-detail-text">
          <strong>{part.name}</strong>
          <small>{part.detail}</small>
        </span>
      </div>
    </div>
  );
}

function FlowFeed() {
  const [off, setOff] = useState<string[]>([]);
  const toggle = (title: string) =>
    setOff((current) =>
      current.includes(title) ? current.filter((item) => item !== title) : [...current, title],
    );
  return (
    <ul className="mv-feed">
      {flows.map(({ title, text, icon: Icon }) => {
        const on = !off.includes(title);
        return (
          <li key={title} className={cx(!on && "is-off")}>
            <span className="mv-feed-icon" aria-hidden="true">
              <Icon strokeWidth={1.5} />
            </span>
            <span className="mv-feed-text">
              <strong>{title}</strong>
              <small>{text}</small>
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-label={title}
              className={cx("mv-switch", on && "is-on")}
              onClick={() => toggle(title)}
            />
          </li>
        );
      })}
      <li className="mv-feed-soon">
        <span className="mv-feed-icon" aria-hidden="true">
          <Workflow strokeWidth={1.5} />
        </span>
        <span className="mv-feed-text">
          <strong>Lav din egen</strong>
          <small>Kommer snart</small>
        </span>
      </li>
    </ul>
  );
}

/** The owner's view of the app: a notification and the admin shortcuts. */
export function AdminScreen() {
  return (
    <div className="mv-handset-screen">
      <div className="mv-handset-status">
        <span>14:32</span>
        <span className="mv-phone-signal">
          <i />
          <i />
          <i />
          <b>5G</b>
        </span>
      </div>
      <div className="mv-handset-note">
        <img src="/brand/movena-mark-inverse.png" alt="" />
        <span>
          <strong>Tilbud accepteret</strong>
          <small>Lise Bang · #133 · lige nu</small>
        </span>
      </div>
      <span className="mv-handset-title">Movena · Administrator</span>
      {[
        { icon: CalendarDays, title: "Planlæg jobs", text: "2 flytninger venter" },
        { icon: Users, title: "Fordel medarbejdere", text: "9 på vagt i dag" },
        { icon: MessageSquareText, title: "Send beskeder", text: "Kunder og medarbejdere" },
      ].map(({ icon: Icon, title, text }) => (
        <div className="mv-handset-row" key={title}>
          <span className="mv-handset-ico">
            <Icon strokeWidth={1.5} />
          </span>
          <span>
            <strong>{title}</strong>
            <small>{text}</small>
          </span>
          <ChevronRight strokeWidth={1.5} />
        </div>
      ))}
    </div>
  );
}

function ValueSection() {
  return (
    <section className="mv-value">
      <div className="mv-wrap">
        <header className="mv-section-head">
          <h2 className="mv-h2">Movena giver jer muligheden for at skalere</h2>
          <p className="mv-lead">
            Movena giver jer redskaberne til at vokse, uden at kontorarbejdet vokser med.
          </p>
        </header>
        <div className="mv-bento">
          <article className="mv-card mv-card-hub">
            <div className="mv-card-copy">
              <span className="mv-tag">Ét system</span>
              <h3>Alt samlet ét sted, uden at skifte mellem systemer</h3>
              <p>
                Movena er bygget specifikt til flytteforretninger, så leads, tilbud, planlægning,
                medarbejdere, jobs og fakturering hænger sammen ét sted.
              </p>
            </div>
            <Hub />
          </article>

          <article className="mv-card mv-card-dark">
            <div className="mv-card-copy">
              <span className="mv-tag">Automatiske flows</span>
              <h3>De næste skridt sker af sig selv</h3>
              <p>Movena holder både kunder og medarbejdere opdateret gennem hele flytningen.</p>
            </div>
            <FlowFeed />
          </article>

          <article className="mv-card mv-card-mobile">
            <div className="mv-card-copy">
              <span className="mv-tag">Arbejd fra telefonen</span>
              <h3>Styr forretningen, uanset hvor I er</h3>
              <p>
                Som ejer eller administrator kan I følge med, planlægge, kommunikere og håndtere
                jobs direkte fra telefonen.
              </p>
            </div>
            <div className="mv-handset" aria-hidden="true">
              <AdminScreen />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- Reasons ---------- */


function ReasonsSection() {
  const rowRef = useRef<HTMLUListElement>(null);
  const settle = useRef<number | null>(null);
  // Three copies of the cards side by side. The visitor always looks at the middle copy:
  // when they scroll into the first or last copy, the row jumps silently by one copy,
  // so it never runs out and never scrolls back.
  const loop = [0, 1, 2].flatMap((copy) => reasons.map((reason) => ({ copy, reason })));

  const copyWidth = () => (rowRef.current ? rowRef.current.scrollWidth / 3 : 0);

  const recentre = () => {
    const row = rowRef.current;
    if (!row) return;
    const width = copyWidth();
    if (row.scrollLeft < width - 4) row.scrollLeft += width;
    else if (row.scrollLeft >= width * 2 - 4) row.scrollLeft -= width;
  };

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const start = () => (row.scrollLeft = copyWidth());
    start();
    window.addEventListener("resize", start);
    return () => window.removeEventListener("resize", start);
  }, []);

  const onScroll = () => {
    if (settle.current !== null) window.clearTimeout(settle.current);
    settle.current = window.setTimeout(recentre, 140);
  };

  const move = (direction: -1 | 1) => {
    const row = rowRef.current;
    const card = row?.firstElementChild as HTMLElement | null;
    if (!row || !card) return;
    recentre();
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section className="mv-reasons">
      <div className="mv-wrap">
        <header className="mv-section-head mv-section-head-row">
          <div>
            <h2 className="mv-h2">Hvorfor vælge Movena?</h2>
            <p className="mv-lead">
              Movena er bygget sammen med flyttebranchen og udvikler sig med jeres forretning.
            </p>
          </div>
          <div className="mv-reasons-actions">
            <Link className="mv-btn mv-btn-outline" to="/om-os">
              Mød Movena
            </Link>
            <button type="button" className="mv-arrow" onClick={() => move(-1)} aria-label="Vis forrige grunde">
              <ChevronLeft strokeWidth={1.5} />
            </button>
            <button type="button" className="mv-arrow" onClick={() => move(1)} aria-label="Vis næste grunde">
              <ChevronRight strokeWidth={1.5} />
            </button>
          </div>
        </header>
        <ul className="mv-reason-row" ref={rowRef} onScroll={onScroll} aria-label="Grunde til at vælge Movena">
          {loop.map(({ copy, reason }) => (
            <li className="mv-reason-card" key={`${copy}-${reason.title}`} aria-hidden={copy !== 1}>
              <span className="mv-reason-icon">
                <ReasonIcon type={reason.icon} />
              </span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mv-faq">
      <div className="mv-wrap mv-faq-inner">
        <div className="mv-faq-intro">
          <h2 className="mv-h2">Det, I måske gerne vil vide</h2>
          <p className="mv-lead">
            Her er svar på det, flyttefirmaer typisk spørger os om. Kan I ikke finde svaret, tager
            vi gerne en snak.
          </p>
          <Link className="mv-btn mv-btn-primary" to="/bliv-ringet-op">
            Bliv ringet op
          </Link>
        </div>
        <div className="mv-faq-list">
          {faqs.map(([question, answer], index) => {
            const isOpen = open === index;
            return (
              <div className={cx("mv-faq-item", isOpen && "is-open")} key={question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${index}`}
                    id={`faq-q-${index}`}
                  >
                    <span>{question}</span>
                    <span className="mv-faq-sign" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${index}`} role="region" aria-labelledby={`faq-q-${index}`} hidden={!isOpen}>
                  <p>{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Callback ---------- */

export function CallbackSection() {
  return (
    <section className="mv-callback" id="kontakt">
      <div className="mv-wrap mv-callback-inner">
        <div className="mv-callback-copy">
          <h2 className="mv-h2">Lad os tage en uforpligtende snak</h2>
          <p className="mv-lead">
            Udfyld formularen, så ringer vi jer op til en uforpligtende snak. I hører mere om os, og
            vil I se Movena, viser vi det gerne.
          </p>
          <ul className="mv-callback-points">
            {["Ingen forpligtelser", "Fokus på jer og jeres hverdag", "Se Movena, hvis I har lyst"].map(
              (point) => (
                <li key={point}>
                  <Check aria-hidden="true" /> {point}
                </li>
              ),
            )}
          </ul>
        </div>
        <CallbackForm />
      </div>
    </section>
  );
}


export function ReasonIcon({ type }: { type: ReasonIconName }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      {type === "industry" && (
        <>
          <path d="M3.5 9.5h15v13h-15zM18.5 14h5l4 4.5v4h-9z" />
          <path d="M7.5 25.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm15 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 9.5V6.8h6v2.7" />
        </>
      )}
      {type === "influence" && (
        <>
          <path d="M5 6.5h22v15H15l-6.5 5v-5H5z" />
          <path d="M10 12h12M10 16h7" />
          <circle cx="23.5" cy="23.5" r="4" />
          <path d="M23.5 21.5v4M21.5 23.5h4" />
        </>
      )}
      {type === "onboarding" && (
        <>
          <rect x="7" y="4.5" width="18" height="23" rx="2" />
          <path d="M12 10h8M12 15h8M12 20h5M3.5 16l3 3 5-6" />
        </>
      )}
      {type === "care" && (
        <>
          <circle cx="10" cy="9" r="4" />
          <path d="M3.5 23.5c.8-5 3-7.5 6.5-7.5 2.3 0 4.1 1.1 5.2 3.3" />
          <path d="M22.5 13.5c-2.8 0-5 2-5 4.7 0 4 5 7.3 5 7.3s5-3.3 5-7.3c0-2.7-2.2-4.7-5-4.7Z" />
        </>
      )}
      {type === "improve" && (
        <>
          <path d="M5 25.5h22M7 23v-5h5v5M14 23v-9h5v9M21 23V9h5v14" />
          <path d="m7 13 6-5 5 3 8-6M22 5h4v4" />
        </>
      )}
      {type === "research" && (
        <>
          <circle cx="13.5" cy="13.5" r="8" />
          <path d="m19.5 19.5 7 7M10 11h7v6h-7zM11.5 11V9h4v2" />
        </>
      )}
    </svg>
  );
}

