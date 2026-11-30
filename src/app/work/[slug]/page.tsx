import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BeforeAfter } from "@/components/BeforeAfter";
import { BuildTimeline } from "@/components/BuildTimeline";
import { GlowOrb } from "@/components/GlowOrb";
import { BrowserFrame } from "@/components/HeroMocks";
import { Icon } from "@/components/icons";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { Eyebrow, GlowButton, SectionTitle } from "@/components/ui";
import { visibleCaseStudies, type Shot } from "@/content/work";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visibleCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = visibleCaseStudies().find((x) => x.slug === slug);
  return c ? { title: `${c.client} glow-up`, description: c.summary, robots: c.consent ? undefined : { index: false } } : {};
}

const Img = ({ shot, alt, sizes }: { shot: Shot; alt: string; sizes: string }) => (
  <Image src={shot.src} alt={alt} width={shot.width} height={shot.height} sizes={sizes} className="block h-auto w-full" draggable={false} />
);

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const c = visibleCaseStudies().find((x) => x.slug === slug);
  if (!c) notFound();
  const hasBefore = Boolean(c.before?.desktop);

  return (
    <>
      <section className="relative overflow-hidden px-gutter pb-16 pt-[calc(var(--header-h)+10vh)]">
        <GlowOrb />
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="mb-6">{c.industry} / {c.location}</Eyebrow>
            <SplitReveal as="h1" immediate className="display text-[clamp(3.2rem,8vw,8rem)] text-dawn">
              {c.client}
            </SplitReveal>
            {!c.consent ? <p className="label mt-6 inline-flex rounded-full border border-amber/40 px-3 py-1.5 text-amber">Preview only / awaiting client consent to publish</p> : null}
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-mist">{c.summary}</p>
            {c.packageName ? <p className="label mt-5 text-haze">Package: {c.packageName}</p> : null}
          </div>
        </div>
      </section>

      {/* Before / after */}
      <section className="px-gutter pb-24">
        <div className="rounded-[26px] border border-line bg-dusk p-2">
          {hasBefore ? (
            <BeforeAfter
              rounded="rounded-[20px]"
              before={<BrowserFrame dark={false} url={c.domain}><Img shot={c.before!.desktop!} alt={`${c.client} website before`} sizes="100vw" /></BrowserFrame>}
              after={<BrowserFrame url={c.domain}><Img shot={c.after.desktop} alt={`${c.client} website after`} sizes="100vw" /></BrowserFrame>}
            />
          ) : (
            <div className="overflow-hidden rounded-[20px]">
              <BrowserFrame url={c.domain}>
                <Img shot={c.after.desktop} alt={`${c.client} website after`} sizes="100vw" />
              </BrowserFrame>
            </div>
          )}
        </div>
        {!hasBefore && c.before?.note ? <p className="label mt-4 text-haze">{c.before.note}</p> : null}

        <div className="mt-6 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="mx-auto max-w-[320px] overflow-hidden rounded-[34px] border-[6px] border-plum bg-plum">
              {c.before?.mobile ? (
                <BeforeAfter rounded="rounded-[28px]" before={<Img shot={c.before.mobile} alt={`${c.client} mobile before`} sizes="320px" />} after={<Img shot={c.after.mobile} alt={`${c.client} mobile after`} sizes="320px" />} />
              ) : (
                <div className="overflow-hidden rounded-[28px]"><Img shot={c.after.mobile} alt={`${c.client} on a phone`} sizes="320px" /></div>
              )}
            </div>
          </div>
          {c.after.video ? (
            <div className="md:col-span-8">
              <div className="overflow-hidden rounded-[22px] border border-line bg-dusk">
                <video src={c.after.video} muted loop playsInline autoPlay preload="metadata" className="block h-auto w-full" aria-label={`Scrolling through the new ${c.client} website`} />
              </div>
              <p className="label mt-3 text-haze">The new site, scrolling</p>
            </div>
          ) : null}
        </div>
      </section>

      {c.scores?.length ? (
        <section className="border-t border-line px-gutter py-24">
          <SectionTitle eyebrow="The numbers">Before + after scores</SectionTitle>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.scores.map((s) => (
              <div key={s.label} className="rounded-[20px] border border-line bg-dusk p-6">
                <p className="label text-haze">{s.label}</p>
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="text-2xl text-haze line-through">{s.before}</span>
                  <Icon name="arrow" className="text-haze" />
                  <span className="display text-[3.4rem] glow-text">{s.after}</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {c.timeline?.length ? (
        <section className="border-t border-line px-gutter py-24 md:py-32">
          <div className="mb-12 grid gap-8 md:grid-cols-12 md:items-end">
            <SectionTitle eyebrow="The build" className="md:col-span-7">
              How it <span className="glow-text">glowed up</span>
            </SectionTitle>
            <p className="text-lg text-mist md:col-span-4 md:col-start-9">Snapshots taken along the way. Drag through the rounds to see how the design evolved with the client&rsquo;s feedback.</p>
          </div>
          <BuildTimeline frames={c.timeline} />
        </section>
      ) : null}

      <section className="border-t border-line px-gutter py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <SectionTitle eyebrow="What we did" className="md:col-span-5">
            The glow-up
          </SectionTitle>
          <Reveal className="space-y-4 md:col-span-6 md:col-start-7" stagger={0.06}>
            {c.highlights.map((h) => (
              <p key={h} data-reveal className="flex gap-3 border-b border-line pb-4 text-lg text-mist">
                <Icon name="check" size={22} className="mt-0.5 shrink-0 text-coral" /> {h}
              </p>
            ))}
          </Reveal>
        </div>
        {c.quote ? (
          <blockquote className="mx-auto mt-24 max-w-4xl text-center">
            <p className="display text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.1] text-dawn">&ldquo;{c.quote.text}&rdquo;</p>
            <footer className="label mt-6 text-haze">{c.quote.author}</footer>
          </blockquote>
        ) : null}
        <div className="mt-20 flex justify-center">
          <GlowButton href="/start">Get your free preview</GlowButton>
        </div>
      </section>
    </>
  );
}
