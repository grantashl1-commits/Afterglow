import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GlowOrb } from "@/components/GlowOrb";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow, GlowButton } from "@/components/ui";
import { visibleCaseStudies } from "@/content/work";

export const metadata: Metadata = { title: "Work", description: "Before and after website glow-ups for New Zealand businesses." };

export default function WorkPage() {
  const work = visibleCaseStudies();
  return (
    <>
      <section className="relative overflow-hidden px-gutter pb-16 pt-[calc(var(--header-h)+10vh)]">
        <GlowOrb />
        <div className="relative max-w-4xl">
          <Eyebrow className="mb-6">The work</Eyebrow>
          <h1 className="display text-[clamp(3rem,7vw,7rem)] text-dawn">
            Befores, afters, <span className="glow-text">and everything between.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-mist">Like a builder&rsquo;s renovation album: the site as we found it, the site as we handed it over, and the build in between.</p>
        </div>
      </section>
      <section className="px-gutter pb-28">
        {work.length ? (
          <Reveal className="grid gap-6 md:grid-cols-2" stagger={0.1}>
            {work.map((c) => (
              <Link key={c.slug} href={`/work/${c.slug}`} data-reveal className="group block rounded-[24px] border border-line bg-dusk p-2 transition-colors duration-500 hover:border-coral/50">
                <div className="overflow-hidden rounded-[18px]">
                  <Image src={c.after.desktop.src} alt={`${c.client} website after`} width={c.after.desktop.width} height={c.after.desktop.height} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]" />
                </div>
                <div className="flex items-end justify-between gap-4 p-5">
                  <div>
                    <h2 className="display text-[2.2rem] text-dawn">{c.client}</h2>
                    <p className="text-mist">{c.industry}, {c.location}</p>
                    {!c.consent ? <p className="label mt-3 text-amber">Preview only / awaiting client consent</p> : null}
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-dawn transition-colors duration-500 group-hover:glow-bg group-hover:text-night">
                    <Icon name="arrowUpRight" size={20} />
                  </span>
                </div>
              </Link>
            ))}
          </Reveal>
        ) : (
          <div className="rounded-[24px] border border-line bg-dusk p-10 text-center">
            <p className="display text-[2.4rem] text-dawn">New glow-ups landing soon.</p>
            <p className="mx-auto mt-4 max-w-md text-mist">We only share a client&rsquo;s before and after with their permission. Want to be next?</p>
            <div className="mt-8 flex justify-center">
              <GlowButton href="/start">Get my free preview</GlowButton>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
