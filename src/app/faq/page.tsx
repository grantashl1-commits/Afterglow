import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { GlowButton } from "@/components/ui";
import { faqs } from "@/content/offer";

export const metadata: Metadata = { title: "FAQ", description: "Straight answers about free previews, ownership, editing and costs." };

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title={<>Straight <span className="glow-text">answers.</span></>} />
      <section className="px-gutter pb-28">
        <div className="max-w-3xl">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-line py-7" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.35rem] font-medium text-dawn [&::-webkit-details-marker]:hidden">
                {f.q}
                <Icon name="plus" className="shrink-0 text-haze transition-transform duration-500 group-open:rotate-45" />
              </summary>
              <p className="mt-4 text-lg leading-relaxed text-mist">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-16">
          <GlowButton href="/start">Get my free preview</GlowButton>
        </div>
      </section>
    </>
  );
}
