"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Bell,
  Box,
  Building2,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  Contact,
  FileText,
  Inbox,
  LayoutGrid,
  Mail,
  Receipt,
  RefreshCw,
  Search,
  Settings,
  Timer,
  Truck,
  UserRound,
  Users,
  Warehouse,
} from "lucide-react";
import { cx } from "./Ui";

/*
  The Movena dashboard, rebuilt in HTML from a screenshot of the real app (24.11.2026),
  so it stays sharp at every size. Everything in it is a fictional demo account:
  the user, the customers and the amounts are made up and not real results.
  It is drawn at a fixed 1440 x 820 and scaled to fit its column.
*/

const DESIGN_W = 1440;
const DESIGN_H = 820;

const nav: Array<{ group: string; items: Array<{ label: string; icon: typeof Inbox; active?: boolean }> }> = [
  { group: "Overblik", items: [{ label: "Dashboard", icon: LayoutGrid, active: true }] },
  {
    group: "Salg",
    items: [
      { label: "Leads", icon: Inbox },
      { label: "Tilbud", icon: FileText },
      { label: "Mails", icon: Mail },
    ],
  },
  {
    group: "Kontakter",
    items: [
      { label: "Personer", icon: Contact },
      { label: "Virksomheder", icon: Building2 },
    ],
  },
  {
    group: "Planlægning",
    items: [
      { label: "Flytninger", icon: ClipboardList },
      { label: "Kalender", icon: CalendarDays },
      { label: "Opgaver", icon: CalendarCheck },
    ],
  },
  {
    group: "Drift",
    items: [
      { label: "Medarbejdere", icon: Users },
      { label: "Køretøjer", icon: Truck },
      { label: "Materialer", icon: Box },
      { label: "Opbevaring", icon: Warehouse },
    ],
  },
  {
    group: "Økonomi",
    items: [
      { label: "Fakturering", icon: Receipt },
      { label: "Tidsregistrering", icon: Timer },
    ],
  },
  { group: "Konto", items: [{ label: "Indstillinger", icon: Settings }] },
];

const stats = [
  { label: "Flytninger i dag", value: "3", note: "2 i gang", icon: ClipboardList },
  { label: "Opgaver i dag", value: "2", note: "1 besigtigelse", icon: CalendarCheck },
  { label: "Medarbejdere med vagt", value: "9", note: "af 11 planlagt i dag", icon: UserRound },
  { label: "Køretøjer planlagt", value: "4", note: "af 5 i brug", icon: CalendarDays },
];

const toPlan = [
  { id: "128", name: "Familien Holm", wish: "25. sep. 2026", route: "Valby → Hellerup" },
  { id: "131", name: "Jens Madsen", wish: "28. sep. 2026", route: "Aarhus C → Risskov" },
  { id: "133", name: "Lise Bang", wish: "1. okt. 2026", route: "Østerbro → Kongens Lyngby" },
  { id: "134", name: "Peter Dahl", wish: "2. okt. 2026", route: "Odense C → Svendborg" },
  { id: "136", name: "Anne Juhl", wish: "5. okt. 2026", route: "Nørrebro → Amager" },
];

const notInvoiced = [
  { id: "104", name: "Familien Berg", amount: "12.450 kr", when: "Flytning 18. sep." },
  { id: "118", name: "Maria Lund", amount: "8.390 kr", when: "Flytning 15. sep." },
  { id: "121", name: "Søren Friis", amount: "22.525 kr", when: "Flytning 16. sep." },
  { id: "122", name: "Karin Vest", amount: "7.060 kr", when: "Flytning 16. sep." },
  { id: "125", name: "Ole Brandt", amount: "9.415 kr", when: "Flytning 17. sep." },
  { id: "126", name: "Mette Skov", amount: "4.540 kr", when: "Opgave 17. sep." },
];

const today = [
  { time: "08:00–12:00", id: "104", name: "Familien Berg", route: "København → Aarhus", status: "I gang" },
  { time: "09:00–14:00", id: "119", name: "Thomas Krog", route: "Valby → Glostrup", status: "I gang" },
  { time: "13:00–16:00", id: "127", name: "Hanne Fog", route: "Vesterbro → Frederiksberg", status: "Planlagt" },
];

const crew = [
  { initials: "SO", name: "Sofie O.", time: "08:00–16:00", job: "#104" },
  { initials: "VL", name: "Viktor L.", time: "08:00–16:00", job: "#104" },
  { initials: "LP", name: "Lasse P.", time: "09:00–14:00", job: "#119" },
  { initials: "JN", name: "Jonas N.", time: "13:00–16:00", job: "#127" },
];

const vehicles = [
  { name: "Bil 01", size: "25 m³", job: "#104 · 08:00–12:00" },
  { name: "Bil 02", size: "20 m³", job: "#119 · 09:00–14:00" },
  { name: "Bil 04", size: "18 m³", job: "#127 · 13:00–16:00" },
  { name: "Trailer", size: "8 m³", job: "#104 · 08:00–12:00" },
];

const sales = [
  { label: "Sager oprettet", value: "4", icon: Users },
  { label: "Sager med tilbud sendt", value: "3", icon: FileText },
  { label: "Tilbud accepteret", value: "2", icon: CalendarCheck },
];


function Card({
  title,
  count,
  children,
  more,
  className,
}: {
  title: string;
  count?: number;
  children: ReactNode;
  more?: string;
  className?: string;
}) {
  return (
    <section className={cx("db-card", className)}>
      <header className="db-card-head">
        <span>{title}</span>
        {count !== undefined && <span className="db-count">{count}</span>}
      </header>
      <div className="db-card-body">{children}</div>
      {more && (
        <span className="db-more">
          {more} <ArrowRight strokeWidth={1.5} />
        </span>
      )}
    </section>
  );
}

/** The app's frame: navy sidebar and top bar. `active` is the sidebar item that is lit. */
export function AppShell({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div className="db">
      <aside className="db-side">
        <img className="db-logo" src="/brand/movena-horizontal-inverse.png" alt="" />
        {nav.map((group) => (
          <div className="db-group" key={group.group}>
            <span className="db-group-label">{group.group}</span>
            {group.items.map(({ label, icon: Icon }) => (
              <span key={label} className={cx("db-nav", label === active && "is-active")}>
                <Icon strokeWidth={1.5} /> {label}
              </span>
            ))}
          </div>
        ))}
      </aside>
      <div className="db-main">
        <div className="db-top">
          <span className="db-search">
            <Search strokeWidth={1.5} /> Søg sager, tilbud, sagsnumre, jobnumre...
          </span>
          <span className="db-user">
            <Bell strokeWidth={1.5} />
            <span className="db-avatar">MK</span>
            Mads Kristensen
            <ChevronDown strokeWidth={1.5} />
          </span>
        </div>
        <div className="db-content">{children}</div>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <AppShell active="Dashboard">
          <div className="db-hello">
            <div>
              <strong>Goddag, Mads</strong>
              <span>Fredag den 18. september 2026 · Europe/Copenhagen</span>
            </div>
            <span className="db-btn">
              Opdateret for 14 sek. siden <RefreshCw strokeWidth={1.5} />
            </span>
          </div>

          <div className="db-stats">
            {stats.map(({ label, value, note, icon: Icon }) => (
              <div className="db-stat" key={label}>
                <Icon strokeWidth={1.5} />
                <span>
                  <small>{label}</small>
                  <span className="db-stat-line">
                    <b>{value}</b> {note}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className="db-row db-row-tall">
            <Card title="Flytninger der skal planlægges" count={5}>
              {toPlan.map((job) => (
                <div className="db-item" key={job.id}>
                  <span className="db-item-text">
                    <span>
                      <em>#{job.id}</em> · {job.name}
                    </span>
                    <small>Ønsket: {job.wish}</small>
                    <small>{job.route}</small>
                  </span>
                  <span className="db-btn db-btn-sm">Planlæg nu</span>
                </div>
              ))}
            </Card>
            <Card title="Ikke faktureret" count={24}>
              {notInvoiced.map((job) => (
                <div className="db-item" key={job.id}>
                  <span className="db-item-text">
                    <span>
                      <em>#{job.id}</em> {job.name} <i>{job.amount}</i>
                    </span>
                    <small>{job.when}</small>
                  </span>
                  <span className="db-btn db-btn-sm">Åbn fakturering</span>
                </div>
              ))}
            </Card>
            <Card title="Dagens plan" more="Se alle flytninger i dag">
              <div className="db-tabs">
                <span className="is-on">Flytninger (3)</span>
                <span>Opgaver (2)</span>
              </div>
              {today.map((job) => (
                <div className="db-plan" key={job.id}>
                  <span className="db-plan-time">{job.time}</span>
                  <span className="db-item-text">
                    <span>
                      <em>#{job.id}</em> · {job.name}
                    </span>
                    <small>{job.route}</small>
                  </span>
                  <span className={cx("db-status", job.status === "I gang" && "is-live")}>
                    {job.status}
                  </span>
                </div>
              ))}
            </Card>
          </div>

          <div className="db-row">
            <Card title="Medarbejdere med vagt" more="Se vagtplan">
              {crew.map((person) => (
                <div className="db-line" key={person.name}>
                  <span className="db-avatar db-avatar-sm">{person.initials}</span>
                  <span className="db-line-name">{person.name}</span>
                  <small>{person.time}</small>
                  <em>{person.job}</em>
                </div>
              ))}
            </Card>
            <Card title="Køretøjer planlagt i dag" more="Se køretøjsplan">
              {vehicles.map((car) => (
                <div className="db-line" key={car.name}>
                  <Truck strokeWidth={1.5} />
                  <span className="db-line-name">{car.name}</span>
                  <small>{car.size}</small>
                  <em>{car.job}</em>
                </div>
              ))}
            </Card>
            <Card title="Salg i dag" more="Se personer">
              {sales.map(({ label, value, icon: Icon }) => (
                <div className="db-line" key={label}>
                  <Icon strokeWidth={1.5} />
                  <span className="db-line-name">{label}</span>
                  <b>{value}</b>
                </div>
              ))}
            </Card>
          </div>

    </AppShell>
  );
}

/** Any app picture drawn at a fixed design size and scaled to the width of its column. */
export function ScaledFrame({
  width = DESIGN_W,
  height = DESIGN_H,
  label,
  children,
}: {
  width?: number;
  height?: number;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    observer.observe(element);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div
      ref={ref}
      className="db-frame"
      style={{ aspectRatio: `${width} / ${height}` }}
      role="img"
      aria-label={label}
    >
      <div
        className="db-scale"
        aria-hidden="true"
        style={{
          width,
          height,
          transform: `scale(${scale || 1})`,
          visibility: scale ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function HeroDashboard() {
  return (
    <ScaledFrame label="Movenas dashboard: dagens flytninger, opgaver, medarbejdere og køretøjer, flytninger der skal planlægges og jobs der mangler fakturering">
      <Dashboard />
    </ScaledFrame>
  );
}
