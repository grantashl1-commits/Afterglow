import { NextResponse } from "next/server";
import { Resend } from "resend";
import { brand, nzd } from "@/config/brand";
import { addOns } from "@/content/offer";
import { priceQuote, type PackageChoice, type UnsureAnswers } from "@/lib/quote";

// Receives the package builder. Emails the lead to LEADS_TO_EMAIL and a
// confirmation to the lead (via Resend). The client portal (prompts/05) will
// also store it; until then email is the record. Totals are recalculated here,
// never trusted from the browser.

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const PACKAGES: PackageChoice[] = ["fresh-coat", "renovation", "full-rebuild", "unsure"];

// Best-effort rate limit per IP (resets when the server instance recycles).
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (str(b.website)) return NextResponse.json({ ok: true }); // honeypot

  const lead = {
    name: str(b.name, 120),
    business: str(b.business, 160),
    email: str(b.email, 200),
    phone: str(b.phone, 40),
    region: str(b.region, 120),
    currentUrl: str(b.currentUrl, 300),
    facebook: str(b.facebook, 300),
    instagram: str(b.instagram, 300),
    linkedin: str(b.linkedin, 300),
    captureConsent: b.captureConsent === true,
    goalsText: str(b.goalsText),
    mustKeep: str(b.mustKeep, 500),
    deadline: str(b.deadline, 120),
    privacyOk: b.privacyOk === true,
    showcaseConsent: b.showcaseConsent === true,
    goals: Array.isArray(b.goals) ? b.goals.map((g) => str(g, 60)).filter(Boolean).slice(0, 12) : [],
    admire: Array.isArray(b.admire) ? b.admire.map((u) => str(u, 300)).filter(Boolean).slice(0, 5) : [],
  };
  const packageId = PACKAGES.includes(b.packageId as PackageChoice) ? (b.packageId as PackageChoice) : null;
  const u = (b.unsure ?? {}) as Partial<UnsureAnswers>;
  const unsure: UnsureAnswers = { pages: (["1-4", "5-8", "9+"] as const).find((p) => p === u.pages) ?? "", feature: u.feature === true, projects: u.projects === true };
  const chosen = Array.isArray(b.addOns) ? b.addOns.filter((id): id is string => typeof id === "string" && addOns.some((a) => a.id === id)) : [];

  if (!lead.name || !lead.business || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) || !packageId || !lead.privacyOk) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  }

  const q = priceQuote(packageId, unsure, chosen);
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Business", lead.business],
    ["Email", lead.email],
    ["Mobile", lead.phone || "-"],
    ["Region", lead.region || "-"],
    ["Current site", lead.currentUrl || "-"],
    ["Facebook / Instagram / LinkedIn", [lead.facebook, lead.instagram, lead.linkedin].filter(Boolean).join("  |  ") || "-"],
    ["OK to capture current site", lead.captureConsent ? "Yes" : "No"],
    ["Package", `${q.pkg.name}${q.recommended ? ` (suggested from: ${unsure.pages} pages${unsure.projects ? ", projects" : ""}${unsure.feature ? ", custom feature" : ""})` : ""}`],
    ["Add-ons", q.lines.slice(1).map((l) => `${l.name} (${l.price === null ? "quote" : nzd(l.price, true)})`).join(", ") || "-"],
    ["Estimate", `${nzd(q.subtotal, true)} + GST = ${nzd(q.total, true)} (deposit ${nzd(q.deposit, true)})`],
    ["Goals", lead.goals.join(", ") || "-"],
    ["Notes", lead.goalsText || "-"],
    ["Sites they admire", lead.admire.join("  |  ") || "-"],
    ["Must keep", lead.mustKeep || "-"],
    ["Deadline", lead.deadline || "-"],
    ["Showcase consent", lead.showcaseConsent ? "Yes" : "No"],
  ];

  if (!process.env.RESEND_API_KEY) {
    console.info("[start] RESEND_API_KEY not set; lead not emailed:", { business: lead.business, package: q.pkg.name });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.LEADS_FROM_EMAIL || `${brand.name} <onboarding@resend.dev>`;
  const table = `<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#777;vertical-align:top">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`)
    .join("")}</table>`;

  const results = await Promise.allSettled([
    resend.emails.send({
      from,
      to: (process.env.LEADS_TO_EMAIL || brand.email || "").split(",").filter(Boolean),
      replyTo: lead.email,
      subject: `New preview request: ${lead.business} (${q.pkg.name})`,
      html: table,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
    resend.emails.send({
      from,
      to: [lead.email],
      subject: `We're building your free preview, ${lead.name.split(" ")[0]}`,
      text: `Hi ${lead.name.split(" ")[0]},\n\nThanks for telling us about ${lead.business}. Here's what happens next:\n\n1. We capture how your current site looks today.\n2. We build a free preview of your new website from your existing content.\n3. We send you the link. Love it? Choose your package. Not for you? No charge.\n\nYour estimate: ${q.pkg.name}${q.lines.length > 1 ? ` + ${q.lines.length - 1} add-on(s)` : ""}, ${nzd(q.total, true)} incl. GST. Nothing to pay until you've seen your preview.\n\n${brand.name}`,
    }),
  ]);
  const failed = results.filter((r) => r.status === "rejected" || (r.status === "fulfilled" && r.value.error));
  if (failed.length === results.length) {
    console.error("[start] email failed", failed);
    return NextResponse.json({ error: "We couldn't send that just now. Please try again in a minute." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}
