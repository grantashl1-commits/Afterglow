"use client";

import { useRef } from "react";
import { journey, phases } from "@/content/offer";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * The client journey drawn as a line that fills with glow as you scroll,
 * each stage lighting up as the line reaches it.
 */
export function Journey({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-journey-fill]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 65%", end: "bottom 65%", scrub: true } }
      );
      gsap.utils.toArray<HTMLElement>("[data-journey-step]").forEach((el) => {
        gsap.fromTo(el, { opacity: 0.25 }, { opacity: 1, duration: 0.6, scrollTrigger: { trigger: el, start: "top 65%", toggleActions: "play none none reverse" } });
      });
    },
    { scope: ref }
  );

  type Item = { key: string; n: number; title: string; body: string; phase: number; you?: string; us?: string };
  const items: Item[] = compact
    ? phases.map((p) => ({ key: `p${p.n}`, n: p.n, title: p.title, body: p.note, phase: p.n }))
    : journey.map((s) => ({ key: `s${s.n}`, n: s.n, title: s.title, body: "", phase: s.phase, you: s.you, us: s.us }));

  return (
    <div ref={ref} className="relative">
      <div className="absolute bottom-3 left-[1.15rem] top-3 w-px bg-line md:left-1/2" aria-hidden>
        <div data-journey-fill className="h-full w-full origin-top glow-bg" />
      </div>
      <ol className="space-y-10 md:space-y-16">
        {items.map((it, i) => {
          const right = i % 2 === 1;
          return (
            <li key={it.key} data-journey-step className="relative grid grid-cols-[2.4rem_1fr] gap-5 md:grid-cols-2 md:gap-16">
              <span className="absolute left-[1.15rem] top-1 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-line bg-dusk text-sm font-semibold text-dawn md:left-1/2">
                {it.n}
              </span>
              <div className={`col-start-2 md:col-start-auto ${right ? "md:col-start-2 md:pl-10" : "md:pr-10 md:text-right"}`}>
                {!compact ? <p className="label mb-2 text-haze">Phase {it.phase}: {phases[it.phase - 1].title}</p> : null}
                <h3 className="display text-[clamp(1.6rem,3vw,2.6rem)] text-dawn">{it.title}</h3>
                {it.you ? (
                  <div className={`mt-4 grid gap-3 text-[0.98rem] leading-relaxed ${right ? "" : "md:justify-items-end"}`}>
                    <p className="max-w-md text-mist">
                      <span className="label mr-2 text-amber">You</span>
                      {it.you}
                    </p>
                    <p className="max-w-md text-mist">
                      <span className="label mr-2 text-coral">Us</span>
                      {it.us}
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-lg text-mist">{it.body}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
