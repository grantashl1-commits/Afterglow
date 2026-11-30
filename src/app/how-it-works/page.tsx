import type { Metadata } from "next";
import { Journey } from "@/components/Journey";
import { PageHero } from "@/components/PageHero";
import { GlowButton } from "@/components/ui";

export const metadata: Metadata = { title: "How it works", description: "From a free preview to a website you own and run yourself, in twelve calm steps." };

export default function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={
          <>
            Twelve steps. <span className="glow-text">Zero surprises.</span>
          </>
        }
        intro="Here's exactly what happens, who does what, and when money changes hands. Nothing is charged until you've seen your free preview."
      />
      <section className="px-gutter pb-24 pt-10">
        <Journey />
        <div className="mt-24 flex justify-center">
          <GlowButton href="/start">Start with step one</GlowButton>
        </div>
      </section>
    </>
  );
}
