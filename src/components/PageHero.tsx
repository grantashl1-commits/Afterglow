import type { ReactNode } from "react";
import { GlowOrb } from "@/components/GlowOrb";
import { SplitReveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <section className="relative overflow-hidden px-gutter pb-16 pt-[calc(var(--header-h)+10vh)]">
      <GlowOrb />
      <div className="relative max-w-4xl">
        <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        <SplitReveal as="h1" immediate className="display text-[clamp(3rem,7vw,7rem)] text-dawn">
          {title}
        </SplitReveal>
        {intro ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{intro}</p> : null}
      </div>
    </section>
  );
}
