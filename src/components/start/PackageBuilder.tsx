"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import { brand, nzd } from "@/config/brand";
import { addOnGroups, addOns, packages } from "@/content/offer";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { priceQuote, recommend, type PackageChoice, type UnsureAnswers } from "@/lib/quote";

type Answers = {
  name: string;
  business: string;
  email: string;
  phone: string;
  region: string;
  currentUrl: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  captureConsent: boolean;
  packageId: PackageChoice | "";
  unsure: UnsureAnswers;
  addOns: string[];
  goals: string[];
  goalsText: string;
  admire: string[];
  mustKeep: string;
  deadline: string;
  privacyOk: boolean;
  showcaseConsent: boolean;
  website: string; // honeypot
};

const empty: Answers = {
  name: "",
  business: "",
  email: "",
  phone: "",
  region: "",
  currentUrl: "",
  facebook: "",
  instagram: "",
  linkedin: "",
  captureConsent: false,
  packageId: "",
  unsure: { pages: "", feature: false, projects: false },
  addOns: [],
  goals: [],
  goalsText: "",
  admire: ["", "", ""],
  mustKeep: "",
  deadline: "",
  privacyOk: false,
  showcaseConsent: false,
  website: "",
};

const GOALS = ["More enquiries", "Look more professional", "Show off our work", "Get found on Google", "Edit it ourselves", "Take bookings or payments", "Hire staff"];
const STEPS = ["About you", "Your current site", "Your package", "Add-ons", "Your goals", "Review + send"];
const STORE = "afterglow-start-v1";
const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

export function PackageBuilder() {
  const [a, setA] = useState<Answers>(empty);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [emailed, setEmailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);

  // Remember progress on this device.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? "null");
      if (saved?.a) setA({ ...empty, ...saved.a, website: "" });
      if (typeof saved?.step === "number") setStep(Math.min(saved.step, STEPS.length - 1));
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded || status === "sent") return;
    try {
      localStorage.setItem(STORE, JSON.stringify({ a, step }));
    } catch {}
  }, [a, step, loaded, status]);

  // Each step slides in.
  useEffect(() => {
    if (!stage.current || prefersReducedMotion()) return;
    gsap.fromTo(stage.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" });
  }, [step]);

  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => setA((p) => ({ ...p, [k]: v }));
  const toggle = (k: "addOns" | "goals", id: string) => setA((p) => ({ ...p, [k]: p[k].includes(id) ? p[k].filter((x) => x !== id) : [...p[k], id] }));

  const quote = useMemo(() => (a.packageId ? priceQuote(a.packageId, a.unsure, a.addOns) : null), [a.packageId, a.unsure, a.addOns]);
  const hasLinks = Boolean(a.currentUrl || a.facebook || a.instagram || a.linkedin);

  const validate = (s: number): string => {
    if (s === 0) {
      if (!a.name.trim()) return "What should we call you?";
      if (!a.business.trim()) return "What's the business called?";
      if (!emailOk(a.email)) return "That email address doesn't look right.";
    }
    if (s === 1 && hasLinks && !a.captureConsent) return "Tick the box so we can look at your current site to build your preview.";
    if (s === 2) {
      if (!a.packageId) return "Choose a package, or pick “Help me choose”.";
      if (a.packageId === "unsure" && !a.unsure.pages) return "Roughly how many pages do you need?";
    }
    if (s === 5 && !a.privacyOk) return "Please tick that you're happy for us to use these details to prepare your preview.";
    return "";
  };

  const go = (to: number) => {
    if (to > step) {
      const err = validate(step);
      if (err) {
        setError(err);
        return;
      }
    }
    setError("");
    setStep(to);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submit = async () => {
    for (let s = 0; s < STEPS.length; s++) {
      const err = validate(s);
      if (err) {
        setStep(s);
        setError(err);
        return;
      }
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/start", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) });
      const json = (await res.json().catch(() => ({}))) as { error?: string; delivered?: boolean };
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setEmailed(json.delivered === true);
      setStatus("sent");
      try {
        localStorage.removeItem(STORE);
      } catch {}
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      setStatus("idle");
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  };

  if (status === "sent") {
    return (
      <div ref={top} className="mx-auto max-w-2xl py-10 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full glow-bg text-night">
          <Icon name="check" size={30} strokeWidth={2.2} />
        </span>
        <h2 className="display mt-8 text-[clamp(2.4rem,5vw,4rem)] text-ink">Thanks, {a.name.split(" ")[0]}. We&rsquo;re on it.</h2>
        <p className="mx-auto mt-5 max-w-md text-lg text-ink-soft">{emailed ? "We\u2019ve emailed you a copy. " : ""}Here&rsquo;s what happens next:</p>
        <ol className="mx-auto mt-10 max-w-md space-y-4 text-left">
          {[
            ["We capture your before", "We save how your current site looks today, with its speed and search scores."],
            ["We build your free preview", "A real preview of your new website, built from your existing content."],
            ["You decide", "We send you the link. Love it? Choose your package. Not for you? No charge, no hard feelings."],
          ].map(([t, b], i) => (
            <li key={t} className="flex gap-4 rounded-2xl bg-white p-5 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper">{i + 1}</span>
              <span>
                <span className="block font-semibold text-ink">{t}</span>
                <span className="text-ink-soft">{b}</span>
              </span>
            </li>
          ))}
        </ol>
        <Link href="/work" className="mt-10 inline-flex items-center gap-2 font-medium text-ink underline underline-offset-4">
          See some glow-ups while you wait <Icon name="arrow" size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div ref={top} className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Steps */}
      <div className="lg:col-span-7 xl:col-span-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <p className="label text-ink-soft">
              Step {step + 1} of {STEPS.length}
            </p>
            <p className="label text-ink-soft">About 3 minutes</p>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sand" role="progressbar" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1} aria-label="Progress">
            <div className="h-full rounded-full glow-bg transition-[width] duration-700 ease-[var(--ease-out-expo)]" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
          </div>
          <ol className="mt-4 hidden flex-wrap gap-x-5 gap-y-1 sm:flex">
            {STEPS.map((s, i) => (
              <li key={s}>
                <button type="button" onClick={() => i < step && go(i)} disabled={i >= step} className={`text-sm ${i === step ? "font-semibold text-ink" : i < step ? "text-ink-soft underline underline-offset-4" : "text-ink-soft/50"}`}>
                  {s}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div ref={stage} className="rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-50px_rgba(22,19,28,0.35)] sm:p-10">
          {step === 0 ? (
            <Step title="First, the basics." intro="So we know who we're building for.">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" required>
                  <input className="field" autoComplete="name" value={a.name} onChange={(e) => set("name", e.target.value)} />
                </Field>
                <Field label="Business name" required>
                  <input className="field" autoComplete="organization" value={a.business} onChange={(e) => set("business", e.target.value)} />
                </Field>
                <Field label="Email" required>
                  <input className="field" type="email" autoComplete="email" value={a.email} onChange={(e) => set("email", e.target.value)} />
                </Field>
                <Field label="Mobile">
                  <input className="field" type="tel" autoComplete="tel" value={a.phone} onChange={(e) => set("phone", e.target.value)} />
                </Field>
                <Field label="Where are you based?" className="sm:col-span-2">
                  <input className="field" placeholder="e.g. Taupō, Bay of Plenty" value={a.region} onChange={(e) => set("region", e.target.value)} />
                </Field>
              </div>
              {/* Honeypot: hidden from people */}
              <label className="hidden" aria-hidden>
                Website <input tabIndex={-1} autoComplete="off" value={a.website} onChange={(e) => set("website", e.target.value)} />
              </label>
            </Step>
          ) : null}

          {step === 1 ? (
            <Step title="Where can we see you now?" intro="Your current website and social pages are what we build your free preview from. No website yet? Just skip ahead.">
              <div className="grid gap-5">
                <Field label="Current website">
                  <input className="field" type="url" inputMode="url" placeholder="https://" value={a.currentUrl} onChange={(e) => set("currentUrl", e.target.value)} />
                </Field>
                <div className="grid gap-5 sm:grid-cols-3">
                  <Field label="Facebook page">
                    <input className="field" placeholder="facebook.com/..." value={a.facebook} onChange={(e) => set("facebook", e.target.value)} />
                  </Field>
                  <Field label="Instagram">
                    <input className="field" placeholder="@yourbusiness" value={a.instagram} onChange={(e) => set("instagram", e.target.value)} />
                  </Field>
                  <Field label="LinkedIn">
                    <input className="field" placeholder="linkedin.com/company/..." value={a.linkedin} onChange={(e) => set("linkedin", e.target.value)} />
                  </Field>
                </div>
                <Check checked={a.captureConsent} onChange={(v) => set("captureConsent", v)}>
                  You can look at and capture my current website and public pages to build a free, private preview.
                </Check>
              </div>
            </Step>
          ) : null}

          {step === 2 ? (
            <Step title="What sort of glow-up?" intro="All prices are one-off. No subscriptions, ever.">
              <div className="grid gap-4">
                {packages.map((p) => (
                  <Choice key={p.id} selected={a.packageId === p.id} onSelect={() => set("packageId", p.id)}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="display text-[1.9rem] text-ink">{p.name}</span>
                      <span className="font-semibold text-ink">
                        {nzd(p.price)} <span className="text-sm font-normal text-ink-soft">+ GST</span>
                      </span>
                    </div>
                    <p className="mt-1 text-ink-soft">
                      {p.bestFor} / {p.pages} / {p.revisions} revision rounds
                    </p>
                    <p className="mt-3 text-sm text-ink-soft">{p.includes.slice(0, 4).join(" · ")}</p>
                  </Choice>
                ))}
                <Choice selected={a.packageId === "unsure"} onSelect={() => set("packageId", "unsure")}>
                  <span className="display text-[1.9rem] text-ink">Help me choose</span>
                  <p className="mt-1 text-ink-soft">Three quick questions and we&rsquo;ll suggest one.</p>
                </Choice>
                {a.packageId === "unsure" ? (
                  <div className="grid gap-5 rounded-2xl bg-paper p-5">
                    <Field label="Roughly how many pages?" required group>
                      <div className="flex flex-wrap gap-2">
                        {(["1-4", "5-8", "9+"] as const).map((v) => (
                          <Pill key={v} on={a.unsure.pages === v} onClick={() => set("unsure", { ...a.unsure, pages: v })}>
                            {v} pages
                          </Pill>
                        ))}
                      </div>
                    </Field>
                    <Check checked={a.unsure.projects} onChange={(v) => set("unsure", { ...a.unsure, projects: v })}>
                      We want to show off projects or a gallery we can update ourselves
                    </Check>
                    <Check checked={a.unsure.feature} onChange={(v) => set("unsure", { ...a.unsure, feature: v })}>
                      We need something custom, like bookings, a quote builder or a client portal
                    </Check>
                    {a.unsure.pages ? (
                      <p className="rounded-xl bg-white p-4 text-ink">
                        We&rsquo;d suggest <strong>{packages.find((p) => p.id === recommend(a.unsure))!.name}</strong>. You can change your mind after you see your preview.
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </Step>
          ) : null}

          {step === 3 ? (
            <Step title="Anything else?" intro="Optional extras, each a fixed one-off price. Skip this if you're not sure; you can add them later.">
              <div className="space-y-8">
                {addOnGroups.map((g) => (
                  <div key={g}>
                    <p className="label mb-3 text-ink-soft">{g}</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {addOns
                        .filter((x) => x.group === g)
                        .map((x) => {
                          const on = a.addOns.includes(x.id);
                          return (
                            <button
                              key={x.id}
                              type="button"
                              aria-pressed={on}
                              onClick={() => toggle("addOns", x.id)}
                              className={`flex gap-4 rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-300 ${
                                on ? "border-coral bg-[#fff4ef] shadow-[0_0_0_3px_rgba(255,110,74,0.15)]" : "border-[#e7dfd3] hover:border-ink/40"
                              }`}
                            >
                              <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${on ? "border-coral bg-coral text-white" : "border-[#cfc5b8]"}`}>
                                {on ? <Icon name="check" size={16} strokeWidth={2.4} /> : null}
                              </span>
                              <span className="flex-1">
                                <span className="flex items-baseline justify-between gap-3">
                                  <span className="font-semibold text-ink">{x.name}</span>
                                  <span className="whitespace-nowrap text-sm font-semibold text-ink">
                                    {x.price === null ? "Quote" : nzd(x.price, x.price % 1 !== 0)}
                                  </span>
                                </span>
                                <span className="mt-1 block text-sm leading-snug text-ink-soft">
                                  {x.what}
                                  {x.per ? ` (${x.per})` : ""}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>
            </Step>
          ) : null}

          {step === 4 ? (
            <Step title="What should the new site do for you?" intro="Pick as many as you like. This shapes your preview.">
              <div className="flex flex-wrap gap-2">
                {GOALS.map((g) => (
                  <Pill key={g} on={a.goals.includes(g)} onClick={() => toggle("goals", g)}>
                    {g}
                  </Pill>
                ))}
              </div>
              <div className="mt-6 grid gap-5">
                <Field label="Anything else we should know?">
                  <textarea className="field min-h-28 resize-y" value={a.goalsText} onChange={(e) => set("goalsText", e.target.value)} placeholder="e.g. we've just won an award, we want more bathroom renovations, our phone number is wrong on Google..." />
                </Field>
                <Field label="Websites you admire (any industry)" group>
                  <div className="grid gap-2">
                    {a.admire.map((v, i) => (
                      <input
                        key={i}
                        className="field"
                        type="url"
                        inputMode="url"
                        placeholder="https://"
                        aria-label={`Website you admire ${i + 1}`}
                        value={v}
                        onChange={(e) => set("admire", a.admire.map((x, j) => (j === i ? e.target.value : x)))}
                      />
                    ))}
                  </div>
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Must keep from your current site">
                    <input className="field" value={a.mustKeep} onChange={(e) => set("mustKeep", e.target.value)} placeholder="e.g. our logo, the testimonials" />
                  </Field>
                  <Field label="Any deadline?">
                    <input className="field" value={a.deadline} onChange={(e) => set("deadline", e.target.value)} placeholder="e.g. before Christmas" />
                  </Field>
                </div>
              </div>
            </Step>
          ) : null}

          {step === 5 && quote ? (
            <Step title="All good?" intro="Nothing is charged now. We build your free preview first, and you decide after you've seen it.">
              <dl className="grid gap-3 rounded-2xl bg-paper p-5 text-ink sm:grid-cols-2">
                <Row k="You">{a.name} / {a.business}</Row>
                <Row k="Email">{a.email}</Row>
                <Row k="Current site">{a.currentUrl || "None yet"}</Row>
                <Row k="Package">
                  {quote.pkg.name}
                  {quote.recommended ? " (suggested)" : ""}
                </Row>
                <Row k="Add-ons">{a.addOns.length ? `${a.addOns.length} selected` : "None"}</Row>
                <Row k="Goals">{a.goals.length ? a.goals.join(", ") : "Not specified"}</Row>
              </dl>
              <div className="mt-6 grid gap-3">
                <Check checked={a.privacyOk} onChange={(v) => set("privacyOk", v)}>
                  I&rsquo;m happy for {brand.name} to use these details to prepare my preview and contact me about it (
                  <Link href="/privacy" className="underline underline-offset-2" target="_blank">
                    privacy
                  </Link>
                  ).
                </Check>
                <Check checked={a.showcaseConsent} onChange={(v) => set("showcaseConsent", v)}>
                  Optional: if I go ahead, you can share before and after images of my website as part of your work. I can change my mind any time.
                </Check>
              </div>
            </Step>
          ) : null}

          {error ? (
            <p role="alert" className="mt-6 rounded-xl bg-[#fff1ec] px-4 py-3 text-[0.95rem] text-[#a3341a]">
              {error}
            </p>
          ) : null}

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#efe8de] pt-6">
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className="inline-flex items-center gap-2 font-medium text-ink-soft hover:text-ink">
                <Icon name="arrowLeft" size={18} /> Back
              </button>
            ) : (
              <span />
            )}
            {step < STEPS.length - 1 ? (
              <button type="button" onClick={() => go(step + 1)} className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-paper transition-transform duration-300 hover:-translate-y-0.5">
                {step === 3 && !a.addOns.length ? "Skip" : "Next"} <Icon name="arrow" size={18} />
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full glow-bg px-7 py-3.5 font-semibold text-night shadow-[0_10px_30px_-10px_rgba(255,110,74,0.8)] transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status === "sending" ? "Sending" : "Send for my free preview"} <Icon name="arrow" size={18} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Live total */}
      <aside className="lg:col-span-5 xl:col-span-4" aria-live="polite">
        <div className="rounded-[28px] bg-ink p-7 text-paper lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
          <p className="label text-mist">Your estimate</p>
          {quote ? (
            <>
              <ul className="mt-5 space-y-3">
                {quote.lines.map((l) => (
                  <li key={l.id} className="flex justify-between gap-4 text-[0.95rem]">
                    <span className="text-mist">{l.name}</span>
                    <span className="whitespace-nowrap">{l.price === null ? "Quote" : nzd(l.price, l.price % 1 !== 0)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[0.95rem]">
                <div className="flex justify-between">
                  <dt className="text-mist">Subtotal (excl. GST)</dt>
                  <dd>{nzd(quote.subtotal, true)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-mist">GST 15%</dt>
                  <dd>{nzd(quote.gst, true)}</dd>
                </div>
                <div className="flex items-baseline justify-between pt-2">
                  <dt className="font-semibold">Total (incl. GST)</dt>
                  <dd className="display text-[2.2rem] glow-text">{nzd(quote.total, true)}</dd>
                </div>
              </dl>
              <p className="mt-5 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-mist">
                Nothing to pay today. If you love your preview, it&rsquo;s a {brand.depositPercent}% deposit of {nzd(quote.deposit, true)} to start, and the rest at go-live.
                {quote.hasQuoted ? " Items marked Quote are priced after we talk." : ""}
              </p>
            </>
          ) : (
            <p className="mt-5 text-mist">Choose a package to see your estimate. Prices are one-off, with no subscriptions.</p>
          )}
          <ul className="mt-6 space-y-2 text-sm text-mist">
            {["Free preview before you pay anything", "You own every account", "$0 a year to run"].map((t) => (
              <li key={t} className="flex gap-2">
                <Icon name="check" size={16} className="mt-0.5 text-amber" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}

function Step({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="display text-[clamp(2rem,4vw,3rem)] text-ink">{title}</h2>
      <p className="mt-3 max-w-xl text-lg text-ink-soft">{intro}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}

/** A labelled field. `group` is for several controls under one heading (pills, lists). */
function Field({ label, required, children, className = "", group = false }: { label: string; required?: boolean; children: ReactNode; className?: string; group?: boolean }) {
  const text = (
    <span className="mb-2 block text-[0.95rem] font-medium text-ink">
      {label}
      {required ? <span className="text-coral"> *</span> : null}
    </span>
  );
  return group ? (
    <div role="group" aria-label={label} className={`block ${className}`}>
      {text}
      {children}
    </div>
  ) : (
    <label className={`block ${className}`}>
      {text}
      {children}
    </label>
  );
}

function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer gap-3 rounded-xl p-1 text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#ff6e4a]" />
      <span className="leading-relaxed">{children}</span>
    </label>
  );
}

function Choice({ selected, onSelect, children }: { selected: boolean; onSelect: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`rounded-2xl border p-5 text-left transition-[border-color,background-color,box-shadow] duration-300 ${
        selected ? "border-coral bg-[#fff4ef] shadow-[0_0_0_3px_rgba(255,110,74,0.15)]" : "border-[#e7dfd3] hover:border-ink/40"
      }`}
    >
      {children}
    </button>
  );
}

function Pill({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full border px-4 py-2.5 text-[0.95rem] transition-colors duration-300 ${on ? "border-ink bg-ink text-paper" : "border-[#ddd3c6] bg-white text-ink hover:border-ink/50"}`}
    >
      {children}
    </button>
  );
}

function Row({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div>
      <dt className="label text-ink-soft">{k}</dt>
      <dd className="mt-1 break-words">{children}</dd>
    </div>
  );
}
