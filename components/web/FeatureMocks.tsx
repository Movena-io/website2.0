"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CalendarCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Filter,
  GripVertical,
  Layers,
  Lock,
  MessageSquareText,
  MoreHorizontal,
  Pencil,
  Phone,
  Plus,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Truck,
  Type,
  Users,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { cx } from "./Ui";

/*
  Product pictures for the feature pages, rebuilt from screenshots of the real app
  (Leads, Flytninger, Opgaver, Fakturering, Ny flytning, Tidsregistrering, Mails,
  Prissætning and Tilbudsformular; November 2026): stat tiles with coloured icons, kanban
  columns with a coloured top, cards with a #-badge, square status labels, settings lists
  with switches. Names, numbers and dates are the fictional demo account used across the
  site, not real customers.
*/

export type Tone = "good" | "bad" | "warn" | "blue" | "plain";

/**
  Draws its child at a fixed design width and zooms it down to fit narrower columns.
  It never goes below `minZoom`: on a phone a big screen stays readable and runs off the
  right edge instead, the way product pages crop their screenshots.
*/
export function Fit({
  width,
  minZoom = 0.55,
  children,
  className,
}: {
  width: number;
  minZoom?: number;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ zoom: 1, crop: false });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const fit = entry.contentRect.width / width;
      const zoom = Math.min(1, Math.max(fit, minZoom));
      setState({ zoom, crop: fit < minZoom });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [width, minZoom]);
  return (
    <div ref={ref} className={cx("fm-fit", state.crop && "is-cropped", className)}>
      <div style={{ width, zoom: state.zoom, flex: "none" }}>{children}</div>
    </div>
  );
}

/* ---------- Primitives ---------- */

export function Pill({ tone = "plain", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cx("fm-pill", `is-${tone}`)}>{children}</span>;
}

export const Badge = ({ children }: { children: ReactNode }) => <span className="fm-badge">#{children}</span>;

export function Panel({
  icon: Icon,
  title,
  sub,
  aside,
  className,
  children,
}: {
  icon?: LucideIcon;
  title: ReactNode;
  sub?: ReactNode;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx("fm-panel", className)}>
      <div className="fm-panel-head">
        {Icon && (
          <span className="fm-panel-ico">
            <Icon strokeWidth={1.5} />
          </span>
        )}
        <span className="fm-panel-title">
          <span>{title}</span>
          {sub && <small>{sub}</small>}
        </span>
        {aside && <span className="fm-panel-aside">{aside}</span>}
      </div>
      <div className="fm-panel-body">{children}</div>
    </div>
  );
}

export type ListRow = {
  lead?: LucideIcon | string;
  main: ReactNode;
  sub?: ReactNode;
  value?: ReactNode;
  pill?: { text: string; tone: Tone };
  strong?: boolean;
};

export type ListSpec = {
  icon?: LucideIcon;
  title: string;
  sub?: string;
  aside?: { text: string; tone: Tone };
  rows: ListRow[];
  foot?: { icon: LucideIcon; text: string; tone?: Tone };
};

export function ListPanel({ spec, className }: { spec: ListSpec; className?: string }) {
  const Foot = spec.foot?.icon;
  return (
    <Panel
      icon={spec.icon}
      title={spec.title}
      sub={spec.sub}
      aside={spec.aside && <Pill tone={spec.aside.tone}>{spec.aside.text}</Pill>}
      className={className}
    >
      {spec.rows.map(({ lead: Lead, main, sub, value, pill, strong }, index) => (
        <div className={cx("fm-row", strong && "is-strong")} key={index}>
          {Lead &&
            (typeof Lead === "string" ? (
              <span className="fm-avatar">{Lead}</span>
            ) : (
              <span className="fm-row-ico">
                <Lead strokeWidth={1.5} />
              </span>
            ))}
          <span className="fm-row-text">
            <span>{main}</span>
            {sub && <small>{sub}</small>}
          </span>
          {value && <span className="fm-row-value">{value}</span>}
          {pill && <Pill tone={pill.tone}>{pill.text}</Pill>}
        </div>
      ))}
      {spec.foot && Foot && (
        <div className={cx("fm-foot", spec.foot.tone && `is-${spec.foot.tone}`)}>
          <Foot strokeWidth={1.5} /> {spec.foot.text}
        </div>
      )}
    </Panel>
  );
}

/** A page of the app without the sidebar: title, counts and the page's own buttons. */
export function AppWindow({
  title,
  sub,
  icon: Icon,
  actions,
  children,
  className,
}: {
  title: string;
  sub?: string;
  icon?: LucideIcon;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("fm-window", className)}>
      <div className="fm-window-head">
        <span className="fm-window-title">
          {Icon && <Icon strokeWidth={1.5} />}
          <span>
            <strong>{title}</strong>
            {sub && <small>{sub}</small>}
          </span>
        </span>
        {actions && <span className="fm-window-actions">{actions}</span>}
      </div>
      <div className="fm-window-body">{children}</div>
    </div>
  );
}

const SearchBox = ({ text }: { text: string }) => (
  <span className="fm-search">
    <Search strokeWidth={1.5} /> {text}
  </span>
);
const FilterBtn = () => (
  <span className="fm-btn">
    <Filter strokeWidth={1.5} /> Filter
  </span>
);
const PrimaryBtn = ({ children, icon = true }: { children: ReactNode; icon?: boolean }) => (
  <span className="fm-btn fm-btn-primary">
    {icon && <Plus strokeWidth={1.5} />} {children}
  </span>
);

type StatTone = "all" | "new" | "contact" | "sent" | "lost" | "plan" | "done" | "move";
const statIcon: Record<StatTone, LucideIcon> = {
  all: Layers,
  new: Sparkles,
  contact: Phone,
  sent: Send,
  lost: XCircle,
  plan: CalendarDays,
  done: CheckCircle2,
  move: Truck,
};

export function StatTiles({
  items,
  columns,
}: {
  items: Array<{ tone: StatTone; label: string; value: string }>;
  columns?: number;
}) {
  return (
    <div className="fm-stats" style={{ gridTemplateColumns: `repeat(${columns ?? items.length}, minmax(0, 1fr))` }}>
      {items.map(({ tone, label, value }) => {
        const Icon = statIcon[tone];
        return (
          <span className="fm-stat" key={label}>
            <span className={cx("fm-stat-ico", `is-${tone}`)}>
              <Icon strokeWidth={1.5} />
            </span>
            <span>
              <small>{label}</small>
              <b>{value}</b>
            </span>
          </span>
        );
      })}
    </div>
  );
}

export function KanbanColumn({
  label,
  tone,
  count,
  children,
}: {
  label: string;
  tone: "blue" | "grey" | "yellow" | "green" | "red";
  count: number;
  children?: ReactNode;
}) {
  return (
    <div className={cx("fm-kcol", `is-${tone}`)}>
      <span className="fm-kcol-head">
        {label} <span className="fm-kcount">{count}</span>
      </span>
      <div className="fm-kcol-body">{children}</div>
    </div>
  );
}

export function LeadCard({
  name,
  id,
  price,
  wish,
  phone,
  contacted,
  plan,
}: {
  name: string;
  id: string;
  price?: string;
  wish?: string;
  phone?: boolean;
  contacted?: string;
  plan?: boolean;
}) {
  return (
    <div className="fm-kcard">
      <span className="fm-kcard-top">
        <span>{name}</span>
        <Badge>{id}</Badge>
      </span>
      <span className="fm-price">
        {price ? <b>{price}</b> : <b className="is-empty">–</b>}
        {price && " kr"} <small>tilbudspris</small>
      </span>
      {wish && (
        <span className="fm-wish">
          {wish} <i>(ønsket)</i>
        </span>
      )}
      {(phone || contacted) && (
        <span className="fm-kcard-foot">
          {phone && (
            <span className="fm-phone">
              <Phone strokeWidth={1.5} /> ·· ·· ·· ··
            </span>
          )}
          {contacted && <small>{contacted}</small>}
        </span>
      )}
      {plan && <span className="fm-outline">Planlæg flytning</span>}
    </div>
  );
}

export function MoveCard({
  name,
  id,
  job,
  route,
  date,
  chip,
  accent,
}: {
  name: string;
  id: string;
  job?: string;
  route: string;
  date: string;
  chip?: string;
  accent?: "green" | "red";
}) {
  return (
    <div className={cx("fm-kcard fm-move", accent && `is-${accent}`)}>
      <span className="fm-kcard-top">
        <span>{name}</span>
        <Badge>{id}</Badge>
        {job && <span className="fm-job">{job}</span>}
      </span>
      <small className="fm-route">{route}</small>
      <span className="fm-chips">
        {chip && <span className="fm-chip is-grey">{chip}</span>}
        <span className="fm-chip">{date}</span>
      </span>
    </div>
  );
}

export function InvoiceCard({
  name,
  id,
  status,
  amount,
  what,
  date,
}: {
  name: string;
  id: string;
  status: { text: string; tone: Tone };
  amount: string;
  what: string;
  date: string;
}) {
  return (
    <div className="fm-invoice">
      <span className="fm-invoice-top">
        <span className="fm-invoice-name">
          {name} <i>#{id}</i> <Pill tone={status.tone}>{status.text}</Pill>
        </span>
        <b className="fm-num">{amount} kr</b>
        <span className="fm-btn">Fakturér</span>
        <MoreHorizontal className="fm-more" strokeWidth={1.5} />
      </span>
      <span className="fm-invoice-sub">
        <span>
          Hele sagen <em>{what}</em>
        </span>
        <small>{date}</small>
        <span className="fm-num">{amount} kr</span>
      </span>
    </div>
  );
}

export function CrewBox({
  title,
  people,
}: {
  title: string;
  people: Array<{ initials: string; name: string; tone: "yellow" | "green" | "blue" | "truck"; meta?: string }>;
}) {
  return (
    <div className="fm-crew">
      <span className="fm-crew-head">
        {title} <span className="fm-kcount">{people.length}</span>
      </span>
      {people.map((person) => (
        <span className="fm-crew-row" key={person.name}>
          <span className={cx("fm-crew-av", `is-${person.tone}`)}>
            {person.tone === "truck" ? <Truck strokeWidth={1.5} /> : person.initials}
          </span>
          <span className="fm-crew-text">
            <span>{person.name}</span>
            <small>
              {person.meta && <>{person.meta} · </>}
              <em>Ledig</em>
            </small>
          </span>
        </span>
      ))}
    </div>
  );
}

export function TaskTable({
  rows,
}: {
  rows: Array<{ job: string; title: string; date: string; time: string; crew: string; status: { text: string; tone: Tone } }>;
}) {
  return (
    <div className="fm-tasks">
      <span className="fm-tth">
        <Type strokeWidth={1.5} /> Titel
      </span>
      <span className="fm-tth">
        <CalendarDays strokeWidth={1.5} /> Dato
      </span>
      <span className="fm-tth">
        <Clock strokeWidth={1.5} /> Tid
      </span>
      <span className="fm-tth">
        <Users strokeWidth={1.5} /> Mandskab
      </span>
      <span className="fm-tth">Status</span>
      {rows.map((row) => (
        <span className="fm-ttr" key={row.job}>
          <span>
            {row.title} <i>{row.job}</i>
          </span>
          <span>{row.date}</span>
          <span>{row.time}</span>
          <span>{row.crew}</span>
          <span>
            <Pill tone={row.status.tone}>{row.status.text}</Pill>
          </span>
        </span>
      ))}
    </div>
  );
}

export function WeekStrip() {
  const days = [
    ["MAN", "14"],
    ["TIRS", "15"],
    ["ONS", "16"],
    ["TORS", "17"],
    ["FRE", "18"],
    ["LØR", "19"],
    ["SØN", "20"],
  ];
  return (
    <div className="fm-week">
      <span className="fm-week-head">
        <strong>Booking</strong>
        <small>18. sep. · Uge 38</small>
      </span>
      <span className="fm-week-days">
        {days.map(([day, date]) => (
          <span className={cx(date === "18" && "is-on")} key={day}>
            <small>{day}</small>
            {date}
          </span>
        ))}
      </span>
    </div>
  );
}

/** A settings list like Indstillinger > Mails: grouped rows with a switch. */
export function SettingsList({
  groups,
}: {
  groups: Array<{ label: string; rows: Array<{ title: string; text: string; on: boolean }> }>;
}) {
  return (
    <div className="fm-settings">
      {groups.map((group) => (
        <div className="fm-set-group" key={group.label}>
          <span className="fm-set-label">{group.label}</span>
          <div className="fm-set-box">
            {group.rows.map((row) => (
              <span className="fm-set-row" key={row.title}>
                <span>
                  <span>{row.title}</span>
                  <small>{row.text}</small>
                </span>
                <span className={cx("fm-switch", !row.on && "is-off")} />
                <ChevronRight className="fm-set-go" strokeWidth={1.5} />
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PriceList({ groups }: { groups: Array<{ label: string; rows: Array<[string, string]> }> }) {
  return (
    <div className="fm-settings">
      {groups.map((group) => (
        <div className="fm-set-group" key={group.label}>
          <span className="fm-set-label">{group.label}</span>
          <div className="fm-set-box">
            {group.rows.map(([title, value]) => (
              <span className="fm-set-row is-price" key={title}>
                <span>
                  <span>{title}</span>
                </span>
                <span className="fm-num">{value}</span>
                <ChevronRight className="fm-set-go" strokeWidth={1.5} />
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function MessageBubble() {
  return (
    <Panel icon={MessageSquareText} title="SMS til Familien Berg" sub="Sendt automatisk · 19. sep.">
      <div className="fm-bubble">
        Hej Familien Berg. Tak fordi I valgte os til jeres flytning. Vil I give os en anmeldelse?
      </div>
      <div className="fm-foot is-good">
        <Check strokeWidth={1.5} /> Leveret
      </div>
    </Panel>
  );
}

/* ---------- Large app screens ---------- */

export function LeadsScreen() {
  return (
    <AppWindow
      title="Leads"
      sub="12 leads · 2 nye"
      actions={
        <>
          <SearchBox text="Søg på nr., navn, e-mail" />
          <FilterBtn />
          <PrimaryBtn>Opret sag</PrimaryBtn>
        </>
      }
    >
      <StatTiles
        items={[
          { tone: "all", label: "ALLE", value: "12" },
          { tone: "new", label: "NY", value: "2" },
          { tone: "contact", label: "KONTAKTET", value: "1" },
          { tone: "sent", label: "TILBUD SENDT", value: "3" },
          { tone: "lost", label: "TABT", value: "4" },
        ]}
      />
      <span className="fm-tabs">
        <span className="is-on">Kanban</span>
        <span>Tabel</span>
      </span>
      <div className="fm-kanban">
        <KanbanColumn label="NY" tone="blue" count={2}>
          <LeadCard name="Anne Juhl" id="136" wish="5. okt." phone />
          <LeadCard name="Bo Kragh" id="137" phone />
        </KanbanColumn>
        <KanbanColumn label="KONTAKTET" tone="grey" count={1}>
          <LeadCard name="Peter Dahl" id="134" wish="2. okt." phone />
        </KanbanColumn>
        <KanbanColumn label="TILBUD SENDT" tone="yellow" count={3}>
          <LeadCard name="Jens Madsen" id="131" price="18.900" wish="28. sep." contacted="Kontaktet for 2 dage siden" />
          <LeadCard name="Lise Bang" id="133" price="9.750" wish="1. okt." />
        </KanbanColumn>
        <KanbanColumn label="ACCEPTERET" tone="green" count={2}>
          <LeadCard name="Familien Berg" id="104" price="12.450" wish="18. sep." plan />
          <LeadCard name="Familien Holm" id="128" price="16.300" wish="25. sep." plan />
        </KanbanColumn>
      </div>
    </AppWindow>
  );
}

export function MovesScreen() {
  return (
    <AppWindow
      title="Flytninger"
      sub="Skal planlægges 3 · Planlagt 4 · Undervejs 2 · Afsluttet 12"
      actions={
        <>
          <SearchBox text="Søg flytninger" />
          <FilterBtn />
          <PrimaryBtn>Ny flytning</PrimaryBtn>
        </>
      }
    >
      <StatTiles
        items={[
          { tone: "sent", label: "SKAL PLANLÆGGES", value: "3" },
          { tone: "plan", label: "PLANLAGT", value: "4" },
          { tone: "move", label: "UNDERVEJS", value: "2" },
          { tone: "done", label: "AFSLUTTET", value: "12" },
        ]}
      />
      <span className="fm-tabs">
        <span>Tabel</span>
        <span className="is-on">Kanban</span>
        <span>Kalender</span>
      </span>
      <div className="fm-kanban">
        <KanbanColumn label="KLADDE" tone="grey" count={1}>
          <MoveCard name="Hanne Fog" id="127" route="Vesterbro → Frederiksberg" date="18. sep. 13:00" chip="Kladde" />
        </KanbanColumn>
        <KanbanColumn label="SKAL PLANLÆGGES" tone="yellow" count={3}>
          <MoveCard name="Familien Holm" id="128" route="Valby → Hellerup" date="Ønsket: 25. sep." />
          <MoveCard name="Jens Madsen" id="131" route="Aarhus C → Risskov" date="Ønsket: 28. sep." />
        </KanbanColumn>
        <KanbanColumn label="PLANLAGT" tone="blue" count={4}>
          <MoveCard name="Familien Berg" id="104" job="J-104" route="København → Aarhus" date="18. sep. 2026" />
          <MoveCard name="Thomas Krog" id="119" job="J-119" route="Valby → Glostrup" date="18. sep. 2026" />
        </KanbanColumn>
        <KanbanColumn label="AFSLUTTET" tone="green" count={12}>
          <MoveCard name="Ole Brandt" id="125" job="J-98" route="Odense C → Svendborg" date="17. sep. 2026" accent="green" />
          <MoveCard name="Mette Skov" id="126" job="J-97" route="Køge → Roskilde" date="17. sep. 2026" accent="green" />
        </KanbanColumn>
      </div>
    </AppWindow>
  );
}

export function PlanScreen() {
  return (
    <AppWindow title="Ny flytning" sub="#104 · Familien Berg" actions={<span className="fm-btn">Opret kladde</span>}>
      <div className="fm-plan">
        <div className="fm-plan-main">
          <span className="fm-set-label">PLANLÆGNING</span>
          <div className="fm-plan-fields">
            {[
              ["Dato", "18/09/2026"],
              ["Start", "08.00"],
              ["Slut", "12.00"],
              ["Estimerede timer", "4"],
            ].map(([label, value]) => (
              <span className="fm-field" key={label}>
                <small>{label}</small>
                <span>{value}</span>
              </span>
            ))}
          </div>
          <div className="fm-plan-boxes">
            <CrewBox title="Køretøjer" people={[{ initials: "", name: "Bil 01 · 25 m³", tone: "truck" }]} />
            <CrewBox
              title="Mandskab"
              people={[
                { initials: "SO", name: "Sofie O.", tone: "yellow" },
                { initials: "VL", name: "Viktor L.", tone: "green" },
                { initials: "LP", name: "Lasse P.", tone: "blue" },
              ]}
            />
          </div>
          <span className="fm-plan-foot">
            <span className="fm-btn">Annullér</span>
            <PrimaryBtn icon={false}>Opret flytning</PrimaryBtn>
          </span>
        </div>
        <div className="fm-plan-side">
          <WeekStrip />
          <span className="fm-side-label">
            Mandskab <span className="fm-kcount">3</span>
          </span>
          {[
            ["SO", "Sofie O.", "yellow"],
            ["VL", "Viktor L.", "green"],
            ["LP", "Lasse P.", "blue"],
          ].map(([initials, name, tone]) => (
            <span className="fm-side-row is-added" key={name}>
              <span className={cx("fm-crew-av", `is-${tone}`)}>{initials}</span>
              <span className="fm-crew-text">
                <span>{name}</span>
                <small>
                  <em>Ledig</em>
                </small>
              </span>
              <span className="fm-added">
                <Check strokeWidth={1.5} /> Tilføjet
              </span>
            </span>
          ))}
          <span className="fm-side-row">
            <span className="fm-crew-av is-blue">JN</span>
            <span className="fm-crew-text">
              <span>Jonas N.</span>
              <small>
                <em>Ledig</em>
              </small>
            </span>
            <span className="fm-btn">Tilføj</span>
          </span>
        </div>
      </div>
    </AppWindow>
  );
}

export function TasksScreen() {
  return (
    <AppWindow
      title="Opgaver"
      sub="Planlagt 2 · Afsluttet 5 · Kladde 1"
      actions={
        <>
          <SearchBox text="Søg opgaver" />
          <PrimaryBtn>Ny opgave</PrimaryBtn>
        </>
      }
    >
      <TaskTable
        rows={[
          { job: "J-133", title: "Besigtigelse", date: "18. sep. 2026", time: "12:00–13:00", crew: "Mads K.", status: { text: "Planlagt", tone: "blue" } },
          { job: "J-131", title: "Besigtigelse", date: "15. sep. 2026", time: "10:00–11:00", crew: "Mads K.", status: { text: "Afsluttet", tone: "good" } },
          { job: "J-129", title: "Nedpakning", date: "14. sep. 2026", time: "09:00–14:00", crew: "Sofie O., Viktor L.", status: { text: "Afsluttet", tone: "good" } },
          { job: "J-135", title: "Besigtigelse", date: "21. sep. 2026", time: "Uden tidspunkt", crew: "–", status: { text: "Kladde", tone: "plain" } },
        ]}
      />
    </AppWindow>
  );
}

export const invoiceRows = [
  { name: "Familien Berg", id: "104", status: { text: "Afsluttet", tone: "good" as Tone }, amount: "12.450", what: "Flytning J-104", date: "18. sep." },
  { name: "Mette Skov", id: "126", status: { text: "Afsluttet", tone: "good" as Tone }, amount: "4.540", what: "2 flytninger og 1 opgave", date: "17. sep." },
  { name: "Søren Friis", id: "121", status: { text: "Afsluttet", tone: "good" as Tone }, amount: "22.525", what: "Flytning J-91", date: "16. sep." },
  { name: "Karin Vest", id: "122", status: { text: "Tabt", tone: "bad" as Tone }, amount: "7.060", what: "Flytning J-92", date: "16. sep." },
];

export function InvoiceScreen() {
  return (
    <AppWindow
      title="Fakturering"
      sub="Ikke faktureret 46.575 kr inkl. moms · 4 sager"
      actions={<SearchBox text="Søg kunde, sag eller faktura" />}
    >
      <span className="fm-tabs is-boxed">
        <span className="is-on">
          Ikke faktureret <i>4</i>
        </span>
        <span>
          Faktureret <i>18</i>
        </span>
      </span>
      <div className="fm-invoices">
        {invoiceRows.map((row) => (
          <InvoiceCard key={row.id} {...row} />
        ))}
      </div>
    </AppWindow>
  );
}

export function TimeScreen() {
  const days = [
    { day: "Fredag 18. sep.", time: "08:02–12:14", job: "Flytning · Familien Berg", hours: "4,2t", icon: CalendarCheck },
    { day: "Torsdag 17. sep.", time: "11:00–15:00", job: "Flytning · Karin Vest", hours: "4t", icon: CalendarCheck },
    { day: "Onsdag 16. sep.", time: "08:00–16:30", job: "Uden job", hours: "8,5t", icon: Pencil },
  ];
  return (
    <AppWindow
      title="Tidsregistrering"
      sub="Godkendt 18t · Afventer godkendelse 16,7t"
      actions={
        <>
          <span className="fm-btn">Skriv tid</span>
          <PrimaryBtn icon={false}>Kopiér planlagt tid</PrimaryBtn>
        </>
      }
    >
      <span className="fm-month">
        <ChevronLeft strokeWidth={1.5} /> September 2026 <ChevronDown strokeWidth={1.5} /> <ChevronRight strokeWidth={1.5} />
        <span className="fm-month-views">
          <span>Uge</span>
          <span className="is-on">Måned</span>
          <span>Lønperiode</span>
        </span>
      </span>
      <div className="fm-time">
        <span className="fm-time-person">
          <span>
            Sofie O. <small>Flyttemand</small>
          </span>
          <span className="fm-btn">Godkend alle</span>
        </span>
        <span className="fm-set-label">UGE 38</span>
        {days.map(({ day, time, job, hours, icon: Icon }) => (
          <div className="fm-time-day" key={day}>
            <span className="fm-time-dayhead">
              <ChevronDown strokeWidth={1.5} /> {day}
              <span className="fm-time-sum">
                <small>Indberettet</small>
                {hours}
              </span>
              <span className="fm-btn">Godkend dag</span>
            </span>
            <span className="fm-time-row">
              <Icon strokeWidth={1.5} />
              <u>{time}</u>
              <span>
                {job} <span className="fm-tag">Kontoret</span>
              </span>
              <b>{hours}</b>
              <span className="fm-btn">Godkend</span>
              <MoreHorizontal strokeWidth={1.5} />
            </span>
          </div>
        ))}
      </div>
    </AppWindow>
  );
}

export function MailsScreen() {
  return (
    <AppWindow title="Mails" icon={Send}>
      <span className="fm-set-row is-master">
        <span>
          <span>Automatiske mails</span>
          <small>Kunderne får automatiske mails gennem hele forløbet.</small>
        </span>
        <span className="fm-switch" />
      </span>
      <SettingsList
        groups={[
          {
            label: "TILBUD OG ACCEPT",
            rows: [
              { title: "Send tilbud til kunden", text: "Sendes, når I trykker Send tilbud", on: true },
              { title: "Opfølgning uden svar", text: "Rykker, hvis kunden ikke har svaret", on: true },
              { title: "Ordrebekræftelse", text: "Sendes efter kundens accept", on: true },
            ],
          },
          {
            label: "INDEN FLYTNINGEN",
            rows: [
              { title: "Flytning planlagt", text: "Sendes, når flytningen er lagt i kalenderen", on: true },
              { title: "Påmindelse dagen før", text: "1 dag før flytningen", on: true },
            ],
          },
        ]}
      />
    </AppWindow>
  );
}

export function FormBuilderScreen() {
  const pages = [
    { tag: "Vælg type", title: "Kundetype", text: "Kunden vælger type", choice: true },
    { tag: "Side 1", title: "Adresser", fields: ["Adresse (fra)", "Adresse (til)", "Ønsket flyttedato"] },
    { tag: "Side 2", title: "Boligtype", fields: ["Etage, nuværende adresse", "Boligens størrelse (m²)", "Antal rum"] },
  ];
  return (
    <AppWindow title="Tilbudsformular" icon={FileText}>
      <span className="fm-builder-bar">
        <span className="fm-seg">
          <span className="is-on">Privat</span>
          <span>Erhverv</span>
        </span>
        <span className="fm-btn">
          Prisen: <b>Timepris</b>
        </span>
        <span className="fm-btn fm-btn-soft">
          <Eye strokeWidth={1.5} /> Se som kunde
        </span>
        <PrimaryBtn>Tilføj side</PrimaryBtn>
      </span>
      <span className="fm-set-label">TILBUDSFORMULAR</span>
      <div className="fm-builder">
        {pages.map((page) => (
          <div className="fm-bpage" key={page.title}>
            <span className="fm-bpage-tag">{page.tag}</span>
            <strong>{page.title}</strong>
            {page.choice ? (
              <>
                <small>{page.text}</small>
                <span className="fm-choice">
                  <span className="is-on">Privatperson</span>
                  <span>Virksomhed</span>
                </span>
              </>
            ) : (
              page.fields?.map((field) => (
                <span className="fm-bfield" key={field}>
                  <small>
                    <GripVertical strokeWidth={1.5} /> {field}
                  </small>
                  <span />
                </span>
              ))
            )}
          </div>
        ))}
      </div>
    </AppWindow>
  );
}

export function PricingScreen() {
  return (
    <AppWindow title="Prissætning" icon={SlidersHorizontal}>
      <PriceList
        groups={[
          { label: "PAKKER", rows: [["Flyttepakke 2", "7.500 kr"], ["Flyttepakke 3", "10.625 kr"]] },
          {
            label: "TILLÆG",
            rows: [
              ["Etage", "pr. etage"],
              ["Tunge genstande", "pr. stk."],
              ["Weekend og aften", "i procent"],
            ],
          },
        ]}
      />
    </AppWindow>
  );
}

export function FormPreview() {
  const fields = [
    ["Flytter fra", "Vesterbro, København"],
    ["Flytter til", "Frederiksbjerg, Aarhus"],
    ["Dato", "18. september 2026"],
    ["Bolig", "4 rum · 96 m²"],
  ];
  return (
    <div className="fm-panel fm-browser">
      <div className="fm-browser-bar">
        <i />
        <i />
        <i />
        <span>
          <Lock strokeWidth={1.5} /> jeresflyttefirma.dk/tilbud
        </span>
      </div>
      <div className="fm-form">
        <strong>Få et tilbud på jeres flytning</strong>
        <div className="fm-form-grid">
          {fields.map(([label, value]) => (
            <span className="fm-field" key={label}>
              <small>{label}</small>
              <span>{value}</span>
            </span>
          ))}
        </div>
        <span className="fm-submit">Send forespørgsel</span>
      </div>
    </div>
  );
}

const leads = [
  { id: "137", name: "Bo Kragh", source: "Telefon", when: "I dag 09:41", pill: { text: "Ny", tone: "blue" as Tone } },
  { id: "136", name: "Anne Juhl", source: "Tilbudsformular", when: "I dag 07:58", pill: { text: "Ny", tone: "blue" as Tone } },
  { id: "135", name: "Rikke Lau", source: "Tilbudsformular · Facebook", when: "I går 21:14", pill: { text: "Tilbud sendt", tone: "warn" as Tone } },
  { id: "133", name: "Lise Bang", source: "Anbefaling", when: "11. sep.", pill: { text: "Tilbud sendt", tone: "warn" as Tone } },
  { id: "128", name: "Familien Holm", source: "Tilbudsformular", when: "9. sep.", pill: { text: "Accepteret", tone: "good" as Tone } },
];

export function LeadTableScreen() {
  return (
    <AppWindow
      title="Leads"
      sub="12 leads · 2 nye"
      actions={
        <>
          <FilterBtn />
          <PrimaryBtn>Opret sag</PrimaryBtn>
        </>
      }
    >
      <span className="fm-tabs">
        <span>Kanban</span>
        <span className="is-on">Tabel</span>
      </span>
      <div className="fm-leadtable">
        <span className="fm-th">Kunde</span>
        <span className="fm-th">Kilde</span>
        <span className="fm-th">Modtaget</span>
        <span className="fm-th">Status</span>
        {leads.map((lead) => (
          <span className="fm-tr" key={lead.id}>
            <span>
              {lead.name} <Badge>{lead.id}</Badge>
            </span>
            <small>{lead.source}</small>
            <small>{lead.when}</small>
            <span>
              <Pill tone={lead.pill.tone}>{lead.pill.text}</Pill>
            </span>
          </span>
        ))}
      </div>
    </AppWindow>
  );
}

const rooms = [
  { name: "Rum 1", boxes: ["088", "091", "", "095", "", "097", "", ""] },
  { name: "Rum 2", boxes: ["099", "", "104", "110", "", "", "112", ""] },
  { name: "Rum 3", boxes: ["", "115", "", "", "118", "", "", "121"] },
  { name: "Rum 4", boxes: ["122", "125", "", "", "", "126", "", ""] },
];

export function Rooms({ count = 4, only }: { count?: number; only?: string }) {
  const shown = only ? rooms.filter((room) => room.name === only) : rooms.slice(0, count);
  return (
    <div className="fm-rooms">
      {shown.map((room) => (
        <div className="fm-room" key={room.name}>
          <span className="fm-room-head">
            {room.name} <small>{room.boxes.filter(Boolean).length} af 8</small>
          </span>
          <div className="fm-boxes">
            {room.boxes.map((box, index) => (
              <span key={index} className={cx("fm-box", box && "is-used", box === "104" && "is-on")}>
                <small>B{index + 1}</small>
                {box && <span>#{box}</span>}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function StorageScreen() {
  return (
    <AppWindow
      title="Opbevaring"
      sub="4 rum · 14 af 32 bokse i brug"
      actions={
        <>
          <SearchBox text="Søg kunde eller boks" />
          <PrimaryBtn>Nyt rum</PrimaryBtn>
        </>
      }
    >
      <StatTiles
        items={[
          { tone: "all", label: "BOKSE", value: "32" },
          { tone: "plan", label: "I BRUG", value: "14" },
          { tone: "done", label: "LEDIGE", value: "18" },
        ]}
      />
      <Rooms />
    </AppWindow>
  );
}

export function FormHeroScreen() {
  return (
    <div className="fm-formhero">
      <FormPreview />
      <div className="fm-formhero-lead">
        <KanbanColumn label="NY" tone="blue" count={3}>
          <LeadCard name="Familien Berg" id="104" wish="18. sep." phone contacted="Lige nu" />
          <LeadCard name="Anne Juhl" id="136" wish="5. okt." phone />
        </KanbanColumn>
      </div>
    </div>
  );
}

export function AutomationScreen() {
  return (
    <AppWindow title="Automationer" sub="Beskeder, der sendes af sig selv · 4 aktive">
      <SettingsList
        groups={[
          {
            label: "KUNDER",
            rows: [
              { title: "Opfølgning på tilbud", text: "Hvis kunden ikke svarer · e-mail", on: true },
              { title: "Påmindelse til kunden", text: "1 dag før flytningen · SMS", on: true },
              { title: "Bed om en anmeldelse", text: "Efter flytningen · e-mail og SMS", on: true },
            ],
          },
          {
            label: "MEDARBEJDERE",
            rows: [{ title: "Jobplan til medarbejderne", text: "Når planen udgives · app", on: true }],
          },
        ]}
      />
    </AppWindow>
  );
}

