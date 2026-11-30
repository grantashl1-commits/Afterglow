import Image from "next/image";
import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { GlowOrb } from "@/components/GlowOrb";
import { BrowserFrame, MockAfter, MockBefore } from "@/components/HeroMocks";
import { Icon, type IconName } from "@/components/icons";
import { Journey } from "@/components/Journey";
import { Reveal, ScrubWords, SplitReveal } from "@/components/motion/Reveal";
import { Eyebrow, GhostButton, GlowButton, SectionTitle } from "@/components/ui";
import { nzd } from "@/config/brand";
import { faqs, packages, runningCosts } from "@/content/offer";
import { visibleCaseStudies } from "@/content/work";

const promises: { icon: IconName; title: string; body: string }[] = [
  { icon: "preview", title: "See it first", body: "A real preview of your new website, built from what you already have. Free, before any money changes hands." },
  { icon: "key", title: "You own everything", body: "Your website's code, hosting and editor are all in your name. No lock-in, no hostage situations." },
  { icon: "edit", title: "Edit it yourself", body: "Change words, photos, projects and team in minutes. No designer needed, no fee for small changes." },
  { icon: "dollar", title: "$0 a year to run", body: "No subscriptions or retainers. You pay for the glow-up, then only for work you ask for." },
];

export default function Home() {
  const work = visibleCaseStudies();
  const featured = work[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-[calc(var(--header-h)+6vh)]">
        <GlowOrb />
        <div className="relative grid items-center gap-14 px-gutter pb-20 lg:grid-cols-12 lg:pb-28">
          <div className="lg:col-span-5">
            <Reveal immediate stagger={0.1}>
              <div data-reveal>
                <Eyebrow className="mb-7">Website glow-ups for NZ businesses</Eyebrow>
              </div>
            </Reveal>
            <SplitReveal as="h1" immediate className="display text-[clamp(3rem,6.6vw,6.6rem)] text-dawn">
              See your new website <span className="glow-text">before you pay</span> a cent.
            </SplitReveal>
            <Reveal immediate delay={0.4} stagger={0.1}>
              <p data-reveal className="mt-8 max-w-lg text-lg leading-relaxed text-mist">
                We rebuild your website from what you already have and show you a free preview. Love it, and it&rsquo;s yours: you own it, you edit it, and it costs $0 a year to run.
              </p>
              <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
                <GlowButton href="/start">Get my free preview</GlowButton>
                <GhostButton href="/work">See the work</GhostButton>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal immediate delay={0.3}>
              <div className="rounded-[26px] border border-line bg-dusk/60 p-2 shadow-[0_40px_120px_-40px_rgba(255,110,74,0.45)] backdrop-blur">
                <BeforeAfter
                  rounded="rounded-[20px]"
                  before={
                    <BrowserFrame dark={false} url="southsideplumbing.co.nz">
                      <MockBefore />
                    </BrowserFrame>
                  }
                  after={
                    <BrowserFrame url="southsideplumbing.co.nz">
                      <MockAfter />
                    </BrowserFrame>
                  }
                />
              </div>
              <p className="label mt-4 text-center text-haze">Illustration / drag to compare</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="border-t border-line px-gutter py-28 md:py-40">
        <div className="grid gap-10 md:grid-cols-12">
          <Eyebrow className="md:col-span-3">The idea</Eyebrow>
          <ScrubWords className="text-[clamp(1.6rem,3.3vw,3.2rem)] font-medium leading-[1.15] tracking-[-0.02em] text-dawn md:col-span-9">
            A builder shows you the before and after of a renovation. We do the same for your website. You see the glow-up first, decide if it&rsquo;s for you, and then we hand over the keys to a site that&rsquo;s entirely yours.
          </ScrubWords>
        </div>
      </section>

      {/* Promises */}
      <section className="px-gutter pb-28 md:pb-40">
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {promises.map((p, i) => (
            <article key={p.title} data-reveal className="group relative overflow-hidden rounded-[22px] border border-line bg-dusk p-7 transition-colors duration-500 hover:border-coral/50">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-coral/0 blur-3xl transition-colors duration-700 group-hover:bg-coral/25" aria-hidden />
              <span className="label text-haze">0{i + 1}</span>
              <Icon name={p.icon} size={30} className="mt-8 text-amber" />
              <h3 className="display mt-6 text-[2rem] text-dawn">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-mist">{p.body}</p>
            </article>
          ))}
        </Reveal>
      </section>

      {/* Featured work */}
      {featured ? (
        <section className="relative overflow-hidden border-t border-line px-gutter py-28 md:py-36">
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionTitle eyebrow="Featured glow-up">
              {featured.client}
              <span className="block text-[0.45em] tracking-[-0.02em] text-mist">{featured.industry}, {featured.location}</span>
            </SectionTitle>
            <GhostButton href={`/work/${featured.slug}`}>See the case study</GhostButton>
          </div>
          {!featured.consent ? (
            <p className="label mb-4 inline-flex rounded-full border border-amber/40 px-3 py-1.5 text-amber">Preview only / awaiting client consent to publish</p>
          ) : null}
          <Reveal>
            <Link href={`/work/${featured.slug}`} className="group block rounded-[26px] border border-line bg-dusk p-2">
              <div className="overflow-hidden rounded-[20px]">
                <BrowserFrame url={featured.domain}>
                  <Image
                    src={featured.after.desktop.src}
                    alt={`${featured.client} website after the glow-up`}
                    width={featured.after.desktop.width}
                    height={featured.after.desktop.height}
                    sizes="(min-width: 1024px) 90vw, 100vw"
                    className="h-auto w-full transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
                  />
                </BrowserFrame>
              </div>
            </Link>
          </Reveal>
          <Reveal className="mt-10 grid gap-4 md:grid-cols-3" stagger={0.08}>
            {featured.highlights.slice(0, 3).map((h) => (
              <p key={h} data-reveal className="flex gap-3 text-mist">
                <Icon name="check" size={20} className="mt-0.5 shrink-0 text-coral" />
                {h}
              </p>
            ))}
          </Reveal>
        </section>
      ) : null}

      {/* How it works (short) */}
      <section className="border-t border-line px-gutter py-28 md:py-36">
        <div className="mb-20 grid gap-8 md:grid-cols-12 md:items-end">
          <SectionTitle eyebrow="How it works" className="md:col-span-8">
            Four steps. <span className="glow-text">Zero pressure.</span>
          </SectionTitle>
          <div className="md:col-span-4 md:text-right">
            <GhostButton href="/how-it-works">The full journey</GhostButton>
          </div>
        </div>
        <Journey compact />
      </section>

      {/* $0 to run */}
      <section className="paper relative overflow-hidden px-gutter py-28 md:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionTitle eyebrow="Running costs" tone="light">
              Your website costs <span className="glow-text">$0</span> a year to run.
            </SectionTitle>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
              No Squarespace, Wix or agency subscription. Your site runs on free plans in your own name. You keep paying only for what you already have.
            </p>
          </div>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <table className="w-full text-left">
              <thead>
                <tr className="label border-b border-ink/15 text-ink-soft">
                  <th className="py-3 font-medium">What</th>
                  <th className="py-3 font-medium">Where</th>
                  <th className="py-3 text-right font-medium">Per year</th>
                </tr>
              </thead>
              <tbody>
                {runningCosts.map((r) => (
                  <tr key={r.item} className="border-b border-ink/10">
                    <td className="py-4 pr-4 text-ink">{r.item}</td>
                    <td className="py-4 pr-4 text-sm text-ink-soft">{r.who}</td>
                    <td className={`py-4 text-right font-semibold ${r.cost === "$0" ? "text-coral" : "text-ink-soft"}`}>{r.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* Packages preview */}
      <section className="px-gutter py-28 md:py-36">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle eyebrow="Packages">
            One-off price. <span className="glow-text">No subscriptions.</span>
          </SectionTitle>
          <GhostButton href="/packages">Packages + add-ons</GhostButton>
        </div>
        <Reveal className="grid gap-4 lg:grid-cols-3" stagger={0.1}>
          {packages.map((p) => (
            <article
              key={p.id}
              data-reveal
              className={`relative flex flex-col rounded-[24px] p-[1.5px] ${p.highlight ? "glow-bg" : "bg-line"}`}
            >
              <div className="flex flex-1 flex-col rounded-[22.5px] bg-dusk p-8">
                <div className="flex items-start justify-between">
                  <h3 className="display text-[2.4rem] text-dawn">{p.name}</h3>
                  {p.highlight ? <span className="label rounded-full glow-bg px-3 py-1 text-night">Most popular</span> : null}
                </div>
                <p className="mt-2 text-mist">{p.bestFor} / {p.pages}</p>
                <p className="mt-8 flex items-baseline gap-2">
                  <span className="display text-[3.2rem] text-dawn">{nzd(p.price)}</span>
                  <span className="text-sm text-haze">+ GST, one-off</span>
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-3 text-mist">
                      <Icon name="check" size={18} className="mt-0.5 shrink-0 text-amber" />
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="label mt-8 text-haze">{p.revisions} revision rounds included</p>
              </div>
            </article>
          ))}
        </Reveal>
        <div className="mt-12 flex justify-center">
          <GlowButton href="/start">Build your package</GlowButton>
        </div>
      </section>

      {/* Care */}
      <section className="border-t border-line px-gutter py-28 md:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionTitle eyebrow="After launch">
              We watch your back. <span className="glow-text">You only pay for fixes.</span>
            </SectionTitle>
          </div>
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:col-span-6" stagger={0.08}>
            {[
              { icon: "pulse" as const, t: "Nightly health checks", b: "Every page, form and image on your site is checked every night. Free, forever." },
              { icon: "shield" as const, t: "We tell you first", b: "If something breaks, we know before your customers do, with a fix quoted up front." },
              { icon: "clock" as const, t: "$85 + GST an hour", b: "Fixes and new work billed only for the time it takes. Nothing monthly, ever." },
              { icon: "edit" as const, t: "Small changes? You've got it", b: "Words, photos and projects are yours to change, any time, at no cost." },
            ].map((c) => (
              <div key={c.t} data-reveal className="rounded-[20px] border border-line bg-dusk p-6">
                <Icon name={c.icon} size={26} className="text-coral" />
                <h3 className="mt-5 text-xl font-semibold text-dawn">{c.t}</h3>
                <p className="mt-2 text-mist">{c.b}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="border-t border-line px-gutter py-28 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionTitle eyebrow="Questions">Fair questions.</SectionTitle>
            <div className="mt-8">
              <GhostButton href="/faq">All questions</GhostButton>
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {faqs.slice(0, 4).map((f) => (
              <details key={f.q} className="group border-b border-line py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium text-dawn [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Icon name="plus" className="shrink-0 text-haze transition-transform duration-500 group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-mist">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
