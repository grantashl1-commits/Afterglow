import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/icons";
import { Reveal, ScrubWords } from "@/components/motion/Reveal";
import { PageHero } from "@/components/PageHero";
import { Eyebrow, GlowButton } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "Why Afterglow exists, and the five promises behind every website we build." };

const principles: { icon: IconName; t: string; b: string }[] = [
  { icon: "preview", t: "Show before we ask", b: "Every enquiry gets a free preview before any money changes hands. If it isn't right for you, you owe nothing." },
  { icon: "key", t: "You own everything", b: "Every account is in your name. We're invited in, and you can remove us in minutes without anything breaking." },
  { icon: "dollar", t: "$0 to run", b: "Your site runs on free plans. You keep paying only for what you already have: your domain, Google Workspace, Xero." },
  { icon: "edit", t: "Your content, our craft", b: "You change words, photos and projects whenever you like. Layout and new features are the only things you'd ever pay us for." },
  { icon: "clock", t: "Pay for work, not for waiting", b: "One-off packages, then an hourly rate only when something needs doing. No retainers. No subscriptions." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Websites shouldn&rsquo;t <span className="glow-text">hold you hostage.</span>
          </>
        }
      />
      <section className="px-gutter pb-24">
        <div className="grid gap-10 md:grid-cols-12">
          <Eyebrow className="md:col-span-3">Why we exist</Eyebrow>
          <ScrubWords className="text-[clamp(1.5rem,3vw,2.8rem)] font-medium leading-[1.18] tracking-[-0.02em] text-dawn md:col-span-9">
            Too many small businesses pay every month for a website they can&rsquo;t change, can&rsquo;t move and don&rsquo;t really own. We think a website should work like a renovation: you see the plans, you sign off, the work gets done beautifully, and then the house is yours.
          </ScrubWords>
        </div>
      </section>
      <section className="border-t border-line px-gutter py-24 md:py-32">
        <Eyebrow className="mb-12">Five promises</Eyebrow>
        <Reveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {principles.map((p, i) => (
            <article key={p.t} data-reveal className="rounded-[22px] border border-line bg-dusk p-7">
              <div className="flex items-center justify-between">
                <Icon name={p.icon} size={28} className="text-amber" />
                <span className="label text-haze">0{i + 1}</span>
              </div>
              <h2 className="display mt-8 text-[2rem] text-dawn">{p.t}</h2>
              <p className="mt-3 leading-relaxed text-mist">{p.b}</p>
            </article>
          ))}
          <article data-reveal className="flex flex-col justify-between rounded-[22px] p-7 glow-bg text-night">
            <p className="display text-[2rem]">Made with AI. Finished by hand.</p>
            <p className="mt-4 leading-relaxed">AI lets us build your preview fast and free. Every design decision, word and detail is then checked and finished by a person.</p>
          </article>
        </Reveal>
        <div className="mt-20 flex justify-center">
          <GlowButton href="/start">See what your site could be</GlowButton>
        </div>
      </section>
    </>
  );
}
