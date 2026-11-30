import type { Metadata } from "next";
import { GlowOrb } from "@/components/GlowOrb";
import { Eyebrow } from "@/components/ui";
import { PackageBuilder } from "@/components/start/PackageBuilder";

export const metadata: Metadata = {
  title: "Build your package + get a free preview",
  description: "Tell us about your business, choose a package and add-ons, and we'll build you a free preview of your new website.",
};

export default function StartPage() {
  return (
    <>
      <section className="relative overflow-hidden px-gutter pb-16 pt-[calc(var(--header-h)+8vh)]">
        <GlowOrb />
        <div className="relative max-w-3xl">
          <Eyebrow className="mb-6">Free preview</Eyebrow>
          <h1 className="display text-[clamp(2.8rem,6.4vw,6rem)] text-dawn">
            Build your package. <span className="glow-text">We&rsquo;ll build your preview.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-mist">Six short steps. Nothing to pay, nothing to upload. You&rsquo;ll see your new website before you decide anything.</p>
        </div>
      </section>
      <section className="paper px-gutter py-14 md:py-20">
        <PackageBuilder />
      </section>
    </>
  );
}
