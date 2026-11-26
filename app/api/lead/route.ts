import { NextResponse } from "next/server";
import { z } from "zod";

/*
  POST /api/lead: the "Bliv ringet op" form.

  - Movena Sales  MOVENA_SALES_INBOUND_KEY (the INBOUND_TOKEN secret of Movena Sales).
                  Its inbound-lead function (Movena-io/market-map, supabase/functions/inbound-lead)
                  creates the company, contact, note and inbox item, and posts to Slack #pipeline.
  - Email         POSTMARK_SERVER_TOKEN, LEAD_EMAIL_TO, LEAD_EMAIL_FROM (to the team).
  - Slack         SLACK_LEAD_WEBHOOK_URL, only as a backup: Movena Sales already posts every
                  lead to Slack, so the website posts only when Movena Sales did not get it.

  Movena Sales and email run side by side. The visitor sees "sent" when at least one place
  got the lead; only if every configured one fails (or none is configured) do they see the
  error with our phone number, so a lead is never lost silently.

  Personal data (name, phone, email) goes to these three only. It is never logged and
  never sent to analytics.
*/

export const runtime = "nodejs";

const text = (max: number) => z.string().trim().max(max);

const Lead = z.object({
  rolle: text(60).min(1),
  navn: text(120).min(1),
  firma: text(160).min(1),
  telefon: text(40).refine((value) => value.replace(/\D/g, "").length >= 8),
  email: z.union([z.literal(""), z.string().trim().max(200).email()]),
  medarbejdere: text(20).default(""),
  flytninger: text(20).default(""),
  systemer: z.array(text(60)).max(10).default([]),
  side: text(200).default(""),
  // Honeypot: a field people never see. Bots fill it in.
  website: z.string().max(500).optional(),
});

type LeadData = z.infer<typeof Lead>;

const TEAM_TO = "vl@movena.io, vcl@movena.io, sto@movena.io";
const FROM = "Movena <noreply@movena.dk>";

function summary(lead: LeadData) {
  return [
    ["Rolle", lead.rolle],
    ["Navn", lead.navn],
    ["Firma", lead.firma],
    ["Telefon", lead.telefon],
    ["E-mail", lead.email || "–"],
    ["Medarbejdere", lead.medarbejdere || "–"],
    ["Flytninger pr. måned", lead.flytninger || "–"],
    ["Bruger i dag", lead.systemer.join(", ") || "–"],
    ["Sendt fra", lead.side || "movena.io"],
  ] as const;
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`${response.status}`);
}

const MOVENA_SALES_URL = "https://tzirbgfmxdzukubqhtou.supabase.co/functions/v1/inbound-lead";

/**
  The lead in Movena Sales. The endpoint takes { name, company, email, phone, cvr?, employees?,
  message? }. Employees is a whole number there and the form asks for a range, so the range
  goes in the message with the other answers, which Movena Sales puts on the timeline note.
*/
function toMovenaSales(lead: LeadData) {
  const key = process.env.MOVENA_SALES_INBOUND_KEY;
  if (!key) return null;
  const message = summary(lead)
    .filter(([label]) => !["Navn", "Firma", "Telefon", "E-mail"].includes(label))
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
  return post(
    process.env.MOVENA_SALES_INBOUND_URL || MOVENA_SALES_URL,
    { name: lead.navn, company: lead.firma, email: lead.email, phone: lead.telefon, message },
    { Authorization: `Bearer ${key}` },
  );
}

function toSlack(lead: LeadData) {
  const url = process.env.SLACK_LEAD_WEBHOOK_URL;
  if (!url) return null;
  const lines = summary(lead).map(([label, value]) => `*${label}:* ${value}`);
  return post(url, {
    text: `Ny lead fra movena.io: ${lead.firma}`,
    blocks: [
      { type: "header", text: { type: "plain_text", text: `Ny lead: ${lead.firma}` } },
      { type: "section", text: { type: "mrkdwn", text: lines.join("\n") } },
    ],
  });
}

function toEmail(lead: LeadData) {
  const token = process.env.POSTMARK_SERVER_TOKEN;
  if (!token) return null;
  const rows = summary(lead);
  const escape = (value: string) =>
    value.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]!);
  return post(
    "https://api.postmarkapp.com/email",
    {
      From: process.env.LEAD_EMAIL_FROM || FROM,
      To: process.env.LEAD_EMAIL_TO || TEAM_TO,
      ReplyTo: lead.email || undefined,
      Subject: `Ny lead fra movena.io: ${lead.firma}`,
      TextBody: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
      HtmlBody: `<table>${rows
        .map(([label, value]) => `<tr><td><b>${escape(label)}</b></td><td>${escape(value)}</td></tr>`)
        .join("")}</table>`,
      MessageStream: "outbound",
    },
    { "X-Postmark-Server-Token": token, Accept: "application/json" },
  );
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const parsed = Lead.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const lead = parsed.data;

  // A bot filled in the hidden field: answer as if it worked, send nothing.
  if (lead.website) return NextResponse.json({ ok: true });

  const sales = toMovenaSales(lead);
  const email = toEmail(lead);
  const [salesResult, emailResult] = await Promise.allSettled([
    sales ?? Promise.reject(new Error("not configured")),
    email ?? Promise.reject(new Error("not configured")),
  ]);

  // Movena Sales posts the lead to Slack itself. Post from here only when it didn't get it.
  let slackResult: PromiseSettledResult<void> | null = null;
  if (salesResult.status === "rejected") {
    const slack = toSlack(lead);
    if (slack) [slackResult] = await Promise.allSettled([slack]);
  }

  const results = { "movena-sales": salesResult, email: emailResult, slack: slackResult };
  const configured = Boolean(sales || email || slackResult);
  if (!configured) {
    console.error("[lead] no destination configured");
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
  for (const [name, result] of Object.entries(results)) {
    // Only the destination and the reason are logged, never the lead's details.
    if (result?.status === "rejected" && !/not configured/.test(String(result.reason)))
      console.error(`[lead] ${name} failed: ${result.reason}`);
  }

  const delivered = Object.values(results).some((result) => result?.status === "fulfilled");
  return delivered
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "failed" }, { status: 502 });
}
