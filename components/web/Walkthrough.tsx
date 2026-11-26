"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { Check } from "lucide-react";
import { kr, sampleJob, sampleTotal } from "@/lib/data/sampleJob";
import { cx } from "./Ui";

export type WalkthroughKind = "request" | "quote" | "planning" | "job" | "invoice";

export type WalkthroughStep = {
  label: string;
  title: string;
  text: string;
  points: string[];
  kind: WalkthroughKind;
};

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";
const SWAP = 220;

/* ---------- Small shared pieces ---------- */

function Tick() {
  return (
    <svg className="wt-tick" viewBox="0 0 16 16" aria-hidden="true">
      <path data-animate="check" d="M3.5 8.5l3 3 6-7" pathLength={1} />
    </svg>
  );
}

/** Labels stacked in one cell. The last one is the finished state. */
function Status({
  states,
  name = "status",
}: {
  states: { text: string; tone: "grey" | "blue" | "green" }[];
  name?: string;
}) {
  return (
    <span className="wt-status">
      {states.map((state, index) => (
        <span
          key={state.text}
          className={cx("wt-badge", `wt-badge-${state.tone}`)}
          data-animate={`${name}-${index + 1}`}
          data-final={index === states.length - 1 ? "" : undefined}
          aria-hidden={index === states.length - 1 ? undefined : true}
        >
          {state.text}
        </span>
      ))}
    </span>
  );
}

/** A button with its idle and confirmed states stacked, so the change is an opacity crossfade. */
function Action({ idle, done }: { idle: string; done: string }) {
  return (
    <span className="wt-action" data-animate="action">
      <span className="wt-action-idle" data-animate="action-idle" aria-hidden="true">
        {idle}
      </span>
      <span className="wt-action-done" data-animate="action-done">
        <Tick /> {done}
      </span>
    </span>
  );
}

function Pointer() {
  return (
    <>
      <svg className="wt-cursor" data-animate="cursor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M4 2.5l11 6.2-4.9 1.2 2.9 5.2-2.2 1.2-2.9-5.2-3.5 3.6z" />
      </svg>
      <span className="wt-tap" data-animate="tap" aria-hidden="true" />
    </>
  );
}

function Lines() {
  return (
    <ul className="wt-lines">
      {sampleJob.lines.map((line) => (
        <li key={line.label} data-animate="row">
          <span>{line.label}</span>
          <span className="wt-num">{kr(line.amount)}</span>
        </li>
      ))}
    </ul>
  );
}

/** A small card beside the main picture: where the job comes from, or where it goes next. */
function Side({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wt-side">
      <span className="wt-side-title">{title}</span>
      {children}
    </div>
  );
}

/** The arrow between the two, with a dot that travels along it once. */
function Link() {
  return (
    <span className="wt-link" data-animate="link" aria-hidden="true">
      <span className="wt-dot" data-animate="dot" />
    </span>
  );
}

/* ---------- The five visuals. Markup is the finished state. ---------- */

function RequestPanel() {
  return (
    <div className="wt-panel">
      <div className="wt-panel-head">
        <span className="wt-panel-title">Leads</span>
      </div>
      <div className="wt-board">
        <div className="wt-column">
          <div className="wt-column-head">
            <span>Ny</span>
            <span className="wt-count">
              <span data-animate="count-old" aria-hidden="true">
                0
              </span>
              <span data-animate="count-new">1</span>
            </span>
          </div>
          <div className="wt-card" data-animate="lead-card">
            <div className="wt-card-top">
              <span className="wt-card-name" data-animate="field">
                {sampleJob.customer}
              </span>
              <span className="wt-badge wt-badge-blue" data-animate="badge">
                Ny lead
              </span>
            </div>
            <dl className="wt-fields">
              <div data-animate="field">
                <dt>Rute</dt>
                <dd>
                  {sampleJob.from} → {sampleJob.to}
                </dd>
              </div>
              <div data-animate="field">
                <dt>Dato</dt>
                <dd>{sampleJob.date}</dd>
              </div>
              <div data-animate="field">
                <dt>Bolig</dt>
                <dd>{sampleJob.home}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="wt-column wt-column-empty">
          <div className="wt-column-head">
            <span>Kontaktet</span>
            <span className="wt-count">
              <span>0</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuotePanel() {
  return (
    <div className="wt-panel">
      <div className="wt-panel-head">
        <span className="wt-panel-title">Tilbud · {sampleJob.customer}</span>
        <Status
          states={[
            { text: "Kladde", tone: "grey" },
            { text: "Sendt", tone: "blue" },
            { text: "Accepteret", tone: "green" },
          ]}
        />
      </div>
      <div className="wt-body">
        <p className="wt-sub" data-animate="lead-card">
          {sampleJob.from} → {sampleJob.to} · {sampleJob.home}
        </p>
        <Lines />
        <div className="wt-total" data-animate="total">
          <span>Tilbudspris</span>
          <span className="wt-num">{kr(sampleTotal)}</span>
        </div>
        <div className="wt-foot">
          <Action idle="Send tilbud" done="Tilbud sendt" />
        </div>
      </div>
    </div>
  );
}

function PlanningPanel() {
  return (
    <div className="wt-panel">
      <div className="wt-panel-head">
        <span className="wt-panel-title">Kalender · {sampleJob.date}</span>
        <Status
          states={[
            { text: "Kladde", tone: "grey" },
            { text: "Udgivet", tone: "green" },
          ]}
        />
      </div>
      <div className="wt-body">
        <div className="wt-day">
          <span className="wt-hour">08</span>
          <span className="wt-hour">10</span>
          <span className="wt-hour">12</span>
          <div className="wt-block" data-animate="block">
            <span className="wt-card-name">{sampleJob.customer}</span>
            <span>
              {sampleJob.from} → {sampleJob.to} · {sampleJob.time}
            </span>
          </div>
        </div>
        <div className="wt-assign">
          <div className="wt-assign-row">
            <span className="wt-label">Medarbejdere</span>
            <span className="wt-people">
              {sampleJob.staff.map((name) => (
                <span className="wt-person" data-animate="staff" key={name}>
                  <span className="wt-avatar">{name.split(" ").map((part) => part[0]).join("")}</span>
                  {name}
                </span>
              ))}
            </span>
          </div>
          <div className="wt-assign-row" data-animate="vehicle">
            <span className="wt-label">Køretøj</span>
            <span>{sampleJob.vehicle}</span>
          </div>
        </div>
        <div className="wt-foot">
          <Action idle="Udgiv plan" done="Plan udgivet" />
        </div>
      </div>
    </div>
  );
}

export function JobPanel() {
  return (
    <div className="wt-phone">
      <div className="wt-phone-screen">
        <div className="wt-phone-home" aria-hidden="true">
          <span className="wt-panel-title">I dag</span>
          <span className="wt-sub">{sampleJob.date}</span>
        </div>
        <div className="wt-banner" data-animate="banner" aria-hidden="true">
          <span className="wt-card-name">Ny opgave</span>
          <span>
            {sampleJob.customer} · {sampleJob.date}
          </span>
        </div>
        <div className="wt-phone-job" data-animate="job-screen">
          <div className="wt-phone-top">
            <span className="wt-panel-title">{sampleJob.customer}</span>
            <Status
              states={[
                { text: "I gang", tone: "blue" },
                { text: "Udført", tone: "green" },
              ]}
            />
          </div>
          <dl className="wt-fields">
            <div data-animate="field">
              <dt>Fra</dt>
              <dd>{sampleJob.from}</dd>
            </div>
            <div data-animate="field">
              <dt>Til</dt>
              <dd>{sampleJob.to}</dd>
            </div>
            <div data-animate="field">
              <dt>Tid</dt>
              <dd>{sampleJob.time}</dd>
            </div>
            <div data-animate="field">
              <dt>Køretøj</dt>
              <dd>{sampleJob.vehicle}</dd>
            </div>
            <div data-animate="field">
              <dt>Registreret</dt>
              <dd>{sampleJob.hours}</dd>
            </div>
          </dl>
          <div className="wt-foot">
            <Action idle="Stop tid" done="Tid registreret" />
          </div>
        </div>
      </div>
    </div>
  );
}

function InvoicePanel() {
  return (
    <div className="wt-panel">
      <div className="wt-panel-head">
        <span className="wt-panel-title">Fakturering · {sampleJob.customer}</span>
        <Status
          states={[
            { text: "Ikke faktureret", tone: "grey" },
            { text: "Faktureret", tone: "green" },
          ]}
        />
      </div>
      <div className="wt-body">
        <p className="wt-sub" data-animate="lead-card">
          Udført {sampleJob.shortDate} · registreret tid: {sampleJob.hours}
        </p>
        <Lines />
        <div className="wt-total" data-animate="total">
          <span>Til fakturering</span>
          <span className="wt-num">{kr(sampleTotal)}</span>
        </div>
        <div className="wt-foot">
          <Action idle="Marker som faktureret" done="Faktureret" />
        </div>
      </div>
    </div>
  );
}

function RequestVisual() {
  return (
    <div className="wt-scene" data-animate="shell">
      <Side title="Jeres hjemmeside">
        <span className="wt-skeleton" />
        <span className="wt-skeleton" />
        <span className="wt-skeleton wt-skeleton-short" />
        <span className="wt-side-button" data-animate="source-button">
          Send forespørgsel
        </span>
      </Side>
      <Link />
      <RequestPanel />
    </div>
  );
}

function QuoteVisual() {
  return (
    <div className="wt-scene" data-animate="shell">
      <QuotePanel />
      <Link />
      <Side title="Kunden">
        <div className="wt-side-body" data-animate="side-body">
          <span>Tilbud</span>
          <span className="wt-num">{kr(sampleTotal)}</span>
          <Status
            name="side-status"
            states={[
              { text: "Modtaget", tone: "blue" },
              { text: "Accepteret", tone: "green" },
            ]}
          />
        </div>
      </Side>
    </div>
  );
}

function PlanningVisual() {
  return (
    <div className="wt-scene" data-animate="shell">
      <PlanningPanel />
      <Link />
      <Side title="Medarbejdernes app">
        <div className="wt-side-body" data-animate="side-body">
          <span>Ny opgave</span>
          <span>{sampleJob.customer}</span>
          <span className="wt-side-muted">{sampleJob.date}</span>
        </div>
      </Side>
    </div>
  );
}

function JobVisual() {
  return (
    <div className="wt-scene" data-animate="shell">
      <JobPanel />
      <Link />
      <Side title="Kontoret">
        <div className="wt-side-body">
          <span>{sampleJob.customer}</span>
          <Status
            name="side-status"
            states={[
              { text: "I gang", tone: "blue" },
              { text: "Udført", tone: "green" },
            ]}
          />
          <span className="wt-side-muted" data-animate="side-body">
            {sampleJob.hours} registreret
          </span>
        </div>
      </Side>
    </div>
  );
}

function InvoiceVisual() {
  return (
    <div className="wt-scene" data-animate="shell">
      <Side title="Fra jobbet">
        <div className="wt-side-body">
          <span>{sampleJob.customer}</span>
          <span className="wt-badge wt-badge-green">Udført</span>
          <span className="wt-side-muted">{sampleJob.hours} registreret</span>
        </div>
      </Side>
      <Link />
      <InvoicePanel />
    </div>
  );
}

const visuals: Record<WalkthroughKind, () => ReactNode> = {
  request: RequestVisual,
  quote: QuoteVisual,
  planning: PlanningVisual,
  job: JobVisual,
  invoice: InvoiceVisual,
};

/* ---------- Motion layer (Web Animations API, plays once per page load) ---------- */

function playStep(step: HTMLElement): Animation[] {
  const kind = step.dataset.wt as WalkthroughKind;
  const stage = step.querySelector<HTMLElement>(".wt-stage");
  if (!stage) return [];
  const mobile = window.matchMedia("(max-width: 767px)").matches;
  const enterDistance = mobile ? 8 : 12;
  const shellDistance = mobile ? 10 : 16;
  const anims: Animation[] = [];

  const all = (name: string) =>
    Array.from(step.querySelectorAll<HTMLElement>(`[data-animate="${name}"]`));
  const one = (name: string) => step.querySelector<HTMLElement>(`[data-animate="${name}"]`);

  const run = (
    el: Element | null | undefined,
    keyframes: Keyframe[],
    delay: number,
    duration: number,
    easing = EASE_OUT,
  ) => {
    if (!el) return;
    anims.push(el.animate(keyframes, { delay, duration, easing, fill: "backwards" }));
  };

  const enter = (
    el: Element | null | undefined,
    delay: number,
    { x = 0, y = 0, scale = 1, duration = 400 } = {},
  ) =>
    run(
      el,
      [
        { opacity: 0, transform: `translate(${x}px, ${y}px) scale(${scale})` },
        { opacity: 1, transform: "none" },
      ],
      delay,
      duration,
    );

  /** Visible from the start, leaves upwards at `at`. Its base style is hidden. */
  const leave = (el: Element | null | undefined, at: number) =>
    run(
      el,
      [
        { opacity: 1, transform: "none", easing: "linear" },
        { opacity: 1, transform: "none", offset: at / (at + SWAP), easing: EASE_OUT },
        { opacity: 0, transform: "translateY(-6px)" },
      ],
      0,
      at + SWAP,
      "linear",
    );

  /** Arrives at `from`, leaves at `to`. Its base style is hidden. */
  const pass = (el: Element | null | undefined, from: number, to: number) => {
    const total = to - from + SWAP;
    run(
      el,
      [
        { opacity: 0, transform: "translateY(6px)", easing: EASE_OUT },
        { opacity: 1, transform: "none", offset: SWAP / total, easing: "linear" },
        { opacity: 1, transform: "none", offset: (to - from) / total, easing: EASE_OUT },
        { opacity: 0, transform: "translateY(-6px)" },
      ],
      from,
      total,
      "linear",
    );
  };

  const arrive = (el: Element | null | undefined, at: number) =>
    run(
      el,
      [
        { opacity: 0, transform: "translateY(6px)" },
        { opacity: 1, transform: "none" },
      ],
      at,
      SWAP,
    );

  /** The click: cursor travel on desktop, tap ripple on mobile and inside the phone. */
  const click = (start: number, { tapOnly = false } = {}) => {
    const target = one("action");
    if (!target) return start;
    const stageBox = stage.getBoundingClientRect();
    const box = target.getBoundingClientRect();
    const tx = box.left - stageBox.left + box.width / 2;
    const ty = box.top - stageBox.top + box.height / 2;
    const press = start + 600;

    if (mobile || tapOnly) {
      run(
        one("tap"),
        [
          { opacity: 0, transform: `translate(${tx}px, ${ty}px) scale(0.6)` },
          { opacity: 0.25, transform: `translate(${tx}px, ${ty}px) scale(0.6)`, offset: 0.02 },
          { opacity: 0, transform: `translate(${tx}px, ${ty}px) scale(1.4)` },
        ],
        press,
        400,
      );
    } else {
      const sx = stageBox.width - 28;
      const sy = stageBox.height - 12;
      const total = 1340;
      const at = `translate(${tx}px, ${ty}px)`;
      run(
        one("cursor"),
        [
          { opacity: 0, transform: `translate(${sx}px, ${sy}px) scale(1)`, easing: EASE_IN_OUT },
          { opacity: 1, transform: `${at} scale(1)`, offset: 600 / total, easing: EASE_OUT },
          { opacity: 1, transform: `${at} scale(0.9)`, offset: 720 / total, easing: EASE_OUT },
          { opacity: 1, transform: `${at} scale(1)`, offset: 840 / total, easing: "linear" },
          { opacity: 1, transform: `${at} scale(1)`, offset: 1140 / total, easing: EASE_OUT },
          { opacity: 0, transform: `${at} scale(1)` },
        ],
        start,
        total,
        "linear",
      );
    }

    run(
      target,
      [{ transform: "scale(1)" }, { transform: "scale(0.97)" }, { transform: "scale(1)" }],
      press,
      280,
    );
    const confirmed = press + 140;
    leave(one("action-idle"), confirmed);
    run(one("action-done"), [{ opacity: 0 }, { opacity: 1 }], confirmed, SWAP);
    all("check").forEach((path) =>
      run(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], confirmed, 260),
    );
    return confirmed;
  };

  /** A tap on any element: ripple plus press. */
  const tapOn = (el: HTMLElement | null, at: number) => {
    if (!el) return;
    const stageBox = stage.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const tx = box.left - stageBox.left + box.width / 2;
    const ty = box.top - stageBox.top + box.height / 2;
    run(
      one("tap"),
      [
        { opacity: 0, transform: `translate(${tx}px, ${ty}px) scale(0.6)` },
        { opacity: 0.25, transform: `translate(${tx}px, ${ty}px) scale(0.6)`, offset: 0.02 },
        { opacity: 0, transform: `translate(${tx}px, ${ty}px) scale(1.4)` },
      ],
      at,
      400,
    );
    run(
      el,
      [{ transform: "scale(1)" }, { transform: "scale(0.97)" }, { transform: "scale(1)" }],
      at,
      280,
    );
  };

  /** The dot travels along the arrow once, from the first card to the second. */
  const travel = (at: number, duration = 400) => {
    const link = one("link");
    if (!link) return at;
    const box = link.getBoundingClientRect();
    const vertical = box.height > box.width;
    const end = vertical ? `translateY(${box.height}px)` : `translateX(${box.width}px)`;
    run(
      one("dot"),
      [
        { opacity: 0, transform: "none", easing: EASE_IN_OUT },
        { opacity: 1, transform: "none", offset: 0.1, easing: EASE_IN_OUT },
        { opacity: 1, transform: end, offset: 0.9, easing: "linear" },
        { opacity: 0, transform: end },
      ],
      at,
      duration,
      "linear",
    );
    return at + duration;
  };

  // Intro, the same for every step: the text, then the picture.
  Array.from(step.querySelectorAll<HTMLElement>(".walkthrough-copy > *")).forEach((el, index) =>
    enter(el, index * 60, { y: enterDistance }),
  );
  enter(one("shell"), 150, { y: shellDistance, scale: 0.98, duration: 500 });

  if (kind === "request") {
    // The customer sends the form on the website, and the lead lands in the board.
    tapOn(one("source-button"), 500);
    const landed = travel(650);
    enter(one("lead-card"), landed, { y: -enterDistance, scale: 0.98, duration: 450 });
    all("field").forEach((el, index) =>
      enter(el, landed + 200 + index * 50, { x: -6, duration: 300 }),
    );
    leave(one("count-old"), landed + 250);
    arrive(one("count-new"), landed + 250);
    enter(one("badge"), landed + 500, { scale: 0.96, duration: 220 });
  }

  if (kind === "quote") {
    // The office sends the quote, it reaches the customer, and comes back accepted.
    enter(one("lead-card"), 400, { y: -enterDistance, duration: 400 });
    const rows = all("row");
    rows.forEach((el, index) => enter(el, 500 + index * 70, { x: -8, duration: 300 }));
    const afterRows = 500 + rows.length * 70;
    enter(one("total"), afterRows, { y: 6, duration: 300 });
    const sent = click(afterRows + 100);
    leave(one("status-1"), sent);
    const received = travel(sent);
    enter(one("side-body"), received, { y: 6, duration: 300 });
    const accepted = received + 400;
    leave(one("side-status-1"), accepted);
    arrive(one("side-status-2"), accepted);
    pass(one("status-2"), sent, accepted + 100);
    arrive(one("status-3"), accepted + 100);
  }

  if (kind === "planning") {
    // The job is placed, people and a vehicle are put on it, and publishing sends it to the app.
    run(
      one("block"),
      [
        { opacity: 0, transform: "scaleX(0.9)" },
        { opacity: 1, transform: "none" },
      ],
      450,
      400,
    );
    all("staff").forEach((el, index) => enter(el, 700 + index * 70, { x: -24, duration: 300 }));
    enter(one("vehicle"), 950, { x: -24, duration: 300 });
    const published = click(1100);
    leave(one("status-1"), published);
    arrive(one("status-2"), published);
    const received = travel(published);
    enter(one("side-body"), received, { y: 6, duration: 300 });
  }

  if (kind === "job") {
    // The job arrives on the phone, the time is stopped, and the office sees it at once.
    run(
      one("banner"),
      [
        { opacity: 0, transform: "translateY(-100%)", easing: EASE_OUT },
        { opacity: 1, transform: "none", offset: 300 / 750, easing: "linear" },
        { opacity: 1, transform: "none", offset: 550 / 750, easing: EASE_OUT },
        { opacity: 0, transform: "none" },
      ],
      450,
      750,
      "linear",
    );
    run(
      one("job-screen"),
      [{ transform: "translateX(100%)" }, { transform: "none" }],
      1000,
      350,
      EASE_IN_OUT,
    );
    all("field").forEach((el, index) => enter(el, 1250 + index * 50, { x: -6, duration: 300 }));
    const done = click(1150, { tapOnly: true });
    leave(one("status-1"), done);
    arrive(one("status-2"), done);
    const seen = travel(done);
    leave(one("side-status-1"), seen);
    arrive(one("side-status-2"), seen);
    enter(one("side-body"), seen, { y: 6, duration: 300 });
  }

  if (kind === "invoice") {
    // What was done on the job becomes the lines to invoice.
    const landed = travel(450);
    enter(one("lead-card"), landed, { y: -enterDistance, duration: 400 });
    const rows = all("row");
    rows.forEach((el, index) => enter(el, landed + 100 + index * 70, { x: -8, duration: 300 }));
    const afterRows = landed + 100 + rows.length * 70;
    enter(one("total"), afterRows, { y: 6, duration: 300 });
    const invoiced = click(afterRows + 100);
    leave(one("status-1"), invoiced);
    arrive(one("status-2"), invoiced);
  }

  return anims;
}

function useWalkthroughMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-wt]"));
    const stageOf = (step: HTMLElement) => step.querySelector<HTMLElement>(".wt-stage");
    const running = new Map<HTMLElement, Animation[]>();

    // Only steps still below the viewport get a pre-state. Everything else is already finished.
    steps.forEach((step) => {
      const top = stageOf(step)?.getBoundingClientRect().top ?? 0;
      step.dataset.played = top >= window.innerHeight ? "false" : "true";
    });

    const finish = (step: HTMLElement) => {
      running.get(step)?.forEach((animation) => animation.finish());
      running.delete(step);
      delete step.dataset.running;
    };
    const finishAll = () => Array.from(running.keys()).forEach(finish);

    let lastY = window.scrollY;
    let goingDown = true;
    const onScroll = () => {
      goingDown = window.scrollY >= lastY;
      lastY = window.scrollY;
      // A step that was jumped past without being seen shows its finished state.
      steps.forEach((step) => {
        if (step.dataset.played !== "false") return;
        const box = stageOf(step)?.getBoundingClientRect();
        if (box && box.bottom < 0) step.dataset.played = "true";
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const step = (entry.target as HTMLElement).closest<HTMLElement>("[data-wt]");
          if (!step) return;
          if (!entry.isIntersecting) {
            if (running.has(step)) finish(step);
            return;
          }
          if (entry.intersectionRatio < 0.35 || step.dataset.played !== "false") return;
          step.dataset.played = "true";
          if (!goingDown) return;
          // Steps are short, so two can be in view at once. Each plays as it arrives.
          const animations = playStep(step);
          // Played faster than drawn, so a visitor scrolling past still sees the whole step.
          animations.forEach((animation) => (animation.playbackRate = 1.9));
          running.set(step, animations);
          step.dataset.running = "";
          Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
            if (running.get(step) === animations) {
              running.delete(step);
              delete step.dataset.running;
            }
          });
        });
      },
      { threshold: [0, 0.35], rootMargin: "0px 0px -12% 0px" },
    );
    steps.forEach((step) => {
      const stage = stageOf(step);
      if (stage) observer.observe(stage);
    });

    const onVisibility = () => {
      if (document.visibilityState === "hidden") finishAll();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", finishAll);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", finishAll);
      document.removeEventListener("visibilitychange", onVisibility);
      running.forEach((animations) => animations.forEach((animation) => animation.cancel()));
      steps.forEach((step) => {
        delete step.dataset.played;
        delete step.dataset.running;
      });
    };
  }, [rootRef]);
}

/* ---------- Section: pinned on desktop, stacked steps on phones ----------
   On desktop the section pins under the nav and scrolling moves through the steps.
   The picture column shows three bands: the end of the previous step (7%, faded),
   the current step (80%) and the start of the next step (13%, faded). */

const PIN_QUERY = "(min-width: 1024px)";

export function Walkthrough({ steps, children }: { steps: WalkthroughStep[]; children?: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useWalkthroughMotion(rootRef);

  // The reel follows the scroll: between two steps the pictures glide, at each step they rest.
  const windowRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const track = trackRef.current;
    const frame = windowRef.current;
    if (!track || !frame) return;
    const media = window.matchMedia(PIN_QUERY);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = Array.from(frame.querySelectorAll<HTMLElement>("[data-flow-step]"));
    const n = items.length;
    const GAP = 48;
    let heights: number[] = [];
    let H = 0;
    let raf = 0;
    let lastActive = -1;

    // Where each step sits when step `a` is current: current centred in the middle 80%,
    // the previous one ending at the 7% line, the next one starting at the 87% line.
    const layoutFor = (a: number) => {
      const y: number[] = [];
      y[a] = 0.07 * H + (0.8 * H - heights[a]) / 2;
      for (let j = a - 1; j >= 0; j--) y[j] = j === a - 1 ? 0.07 * H - heights[j] : y[j + 1] - GAP - heights[j];
      for (let j = a + 1; j < n; j++) y[j] = j === a + 1 ? 0.87 * H : y[j - 1] + heights[j - 1] + GAP;
      return y;
    };
    const fade = (j: number, a: number) => (j === a ? 1 : Math.abs(j - a) === 1 ? 0.3 : 0);
    // A gentle S-curve: no sudden start or stop when a step begins or ends its glide.
    const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

    // The reel does not jump with each wheel notch: the drawn position follows the
    // scroll position with a short, frame-rate independent lag.
    let shown = -1;
    let lastTime = 0;
    const targetProgress = () => {
      const box = track.getBoundingClientRect();
      const distance = track.offsetHeight - window.innerHeight;
      return distance > 0 ? Math.min(Math.max(-box.top / distance, 0), 1) : 0;
    };

    const draw = (progress: number) => {
      const f = progress * (n - 1);
      const from = Math.min(Math.floor(f), n - 2);
      // Rest briefly at each step, glide for most of the stretch in between.
      let t = Math.min(Math.max((f - from - 0.12) / 0.76, 0), 1);
      t = reduced.matches ? Math.round(t) : ease(t);
      const a = layoutFor(from);
      const b = layoutFor(from + 1);
      items.forEach((item, j) => {
        const y = a[j] + (b[j] - a[j]) * t;
        const o = fade(j, from) + (fade(j, from + 1) - fade(j, from)) * t;
        item.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        item.style.opacity = o.toFixed(3);
      });
      const current = t < 0.5 ? from : from + 1;
      if (current !== lastActive) {
        lastActive = current;
        setActive(current);
      }
    };

    const render = (time: number) => {
      raf = 0;
      if (!media.matches) {
        items.forEach((item) => {
          item.style.transform = "";
          item.style.opacity = "";
        });
        shown = -1;
        return;
      }
      const target = targetProgress();
      const dt = lastTime ? Math.min(time - lastTime, 64) : 16;
      lastTime = time;
      if (shown < 0 || reduced.matches || Math.abs(target - shown) > 0.5) shown = target;
      else shown += (target - shown) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - shown) < 0.0002) shown = target;
      draw(shown);
      if (shown !== target) raf = requestAnimationFrame(render);
      else lastTime = 0;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    const measure = () => {
      setPinned(media.matches);
      H = frame.clientHeight;
      heights = items.map((item) => item.offsetHeight);
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    items.forEach((item) => observer.observe(item));
    media.addEventListener("change", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("scroll", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // A click on a stop scrolls to the part of the track where that step is shown.
  const goTo = (index: number) => (event: ReactMouseEvent) => {
    const track = trackRef.current;
    if (!track || !window.matchMedia(PIN_QUERY).matches) return;
    event.preventDefault();
    const distance = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: top + (index / Math.max(steps.length - 1, 1)) * distance,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      className="mv-flow"
      id="saadan-virker-det"
      ref={rootRef}
      style={{ "--flow-steps": steps.length } as CSSProperties}
    >
      <div className="mv-wrap">
        <header className="mv-section-head">
          <h2 className="mv-h2">Sådan fungerer Movena</h2>
          <p className="mv-lead">
            Følg hele flytningen i ét samlet flow – fra den første henvendelse til jobbet er udført
            og faktureret.
          </p>
        </header>
      </div>

      <div className="mv-flow-track" ref={trackRef}>
        <div className="mv-flow-pin">
          <div className="mv-wrap mv-flow-grid">
            <nav className="mv-route" aria-label="Trin i flowet">
              <ol className="mv-route-list">
                {steps.map((step, index) => (
                  <li
                    key={step.label}
                    className={cx(
                      "mv-route-stop",
                      index === active && "is-active",
                      index < active && "is-done",
                    )}
                  >
                    <a
                      href={`#trin-${index + 1}`}
                      onClick={goTo(index)}
                      aria-current={index === active ? "step" : undefined}
                    >
                      <span className="mv-route-node">
                        {index < active ? <Check aria-hidden="true" /> : index + 1}
                      </span>
                      <span className="mv-route-label">{step.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
              {/* All step texts share one cell, so switching step never moves the list. */}
              <div className="mv-route-panel">
                {steps.map((step, index) => (
                  <div
                    key={step.label}
                    className={cx("mv-route-detail", index === active && "is-shown")}
                    aria-hidden={index !== active}
                  >
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <ul>
                      {step.points.map((point) => (
                        <li key={point}>
                          <Check aria-hidden="true" /> {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>

            <div className={cx("mv-flow-window", pinned && "is-pinned")} ref={windowRef}>
              <div className="mv-flow-reel">
                {steps.map((step, index) => {
                  const Visual = visuals[step.kind];
                  return (
                    <article
                      className={cx(
                        "mv-flow-step wt-step",
                        index === active && "is-current",
                        index === active - 1 && "is-prev",
                        index === active + 1 && "is-next",
                      )}
                      data-wt={step.kind}
                      data-flow-step={index}
                      id={`trin-${index + 1}`}
                      key={step.label}
                    >
                      <div className="mv-flow-copy">
                        <span className="mv-flow-count">
                          <span>{index + 1}</span> {step.label}
                        </span>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                        <ul>
                          {step.points.map((point) => (
                            <li key={point}>
                              <Check aria-hidden="true" /> {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mv-flow-stage wt-stage">
                        <Visual />
                        <Pointer />
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
