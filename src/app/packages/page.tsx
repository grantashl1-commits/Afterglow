import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/PageHero";
import { GlowButton, SectionTitle } from "@/components/ui";
import { brand, incGst, nzd } from "@/config/brand";
import { addOnGroups, addOns, packages } from "@/content/offer";

export const metadata: Metadata = { title: "Packages", description: "One-off website glow-up packages and add-ons. No subscriptions, no retainers." };

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Packages"
        title={
          <>
            Pay once. <span className="glow-text">Own it forever.</span>
          </>
        }
        intro="Every package starts with a free preview, so you see your new website before you pay anything. Prices are in NZD, excluding GST."
      />

      <section className="px-gutter pb-24">
        <Reveal className="grid gap-4 lg:grid-cols-3" stagger={0.1}>
          {packages.map((p) => (
            <article key={p.id} data-reveal className={`flex flex-col rounded-[24px] p-[1.5px] ${p.highlight ? "glow-bg" : "bg-line"}`}>
              <div className="flex flex-1 flex-col rounded-[22.5px] bg-dusk p-8">
                <h2 className="display text-[2.6rem] text-dawn">{p.name}</h2>
                <p className="mt-2 text-mist">{p.bestFor} / {p.pages}</p>
                <p className="mt-8">
                  <span className="display text-[3.4rem] text-dawn">{nzd(p.price)}</span>
                  <span className="ml-2 text-sm text-haze">+ GST ({nzd(incGst(p.price))} incl.)</span>
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-3 text-mist">
                      <Icon name="check" size={18} className="mt-0.5 shrink-0 text-amber" /> {x}
                    </li>
                  ))}
                  <li className="flex gap-3 text-mist">
                    <Icon name="check" size={18} className="mt-0.5 shrink-0 text-amber" /> {p.revisions} revision rounds
                  </li>
                </ul>
              </div>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="paper px-gutter py-24 md:py-32">
        <SectionTitle eyebrow="Add-ons" tone="light">
          Fixed-price extras.
        </SectionTitle>
        <p className="mt-6 max-w-xl text-lg text-ink-soft">Add any of these to a package, or ask for them later. We never need your passwords: you add us as a manager or we do it together.</p>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {addOnGroups.map((g) => (
            <div key={g}>
              <p className="label mb-4 text-ink-soft">{g}</p>
              <ul className="divide-y divide-ink/10 border-y border-ink/10">
                {addOns
                  .filter((a) => a.group === g)
                  .map((a) => (
                    <li key={a.id} className="grid grid-cols-[auto_1fr_auto] items-start gap-4 py-4">
                      <Icon name={a.icon} size={22} className="mt-0.5 text-coral" />
                      <div>
                        <p className="font-semibold text-ink">{a.name}</p>
                        <p className="mt-1 text-sm leading-snug text-ink-soft">{a.what}</p>
                      </div>
                      <p className="whitespace-nowrap text-right font-semibold text-ink">
                        {a.price === null ? "Quote" : nzd(a.price, a.price % 1 !== 0)}
                        {a.per ? <span className="block text-xs font-normal text-ink-soft">{a.per}</span> : null}
                      </p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="px-gutter py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionTitle eyebrow="After launch" className="lg:col-span-5">
            No retainers. <span className="glow-text">Just fixes.</span>
          </SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { t: `${nzd(brand.hourlyRate)} + GST an hour`, b: `${nzd(incGst(brand.hourlyRate), true)} incl. GST. 30-minute minimum. Anything over an hour is quoted before we start.` },
              { t: "Fix-it Credits", b: "Prefer certainty? Buy a block of hours up front (for example 5 hours) and use them any time within 12 months. A one-off purchase, not a subscription." },
              { t: `${brand.warrantyDays}-day warranty`, b: "Anything we built that doesn't work as agreed in the first 30 days, we fix free." },
              { t: "Free monitoring", b: "Your site is checked every night for as long as we look after it. You hear from us before your customers notice." },
            ].map((c) => (
              <div key={c.t} className="rounded-[20px] border border-line bg-dusk p-6">
                <h3 className="text-xl font-semibold text-dawn">{c.t}</h3>
                <p className="mt-2 leading-relaxed text-mist">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 rounded-[24px] border border-line bg-dusk p-8 md:p-10">
          <h3 className="display text-[2rem] text-dawn">How payment works</h3>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              ["Free preview", "We build it before you pay anything."],
              [`${brand.depositPercent}% deposit`, "When you accept your preview. Your portal opens and the build starts."],
              [`${100 - brand.depositPercent}% at go-live`, "Your website's code and accounts are fully yours once the balance is paid."],
            ].map(([t, b], i) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full glow-bg font-semibold text-night">{i + 1}</span>
                <span>
                  <span className="block font-semibold text-dawn">{t}</span>
                  <span className="text-mist">{b}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-14 flex justify-center">
          <GlowButton href="/start">Build your package</GlowButton>
        </div>
      </section>
    </>
  );
}
