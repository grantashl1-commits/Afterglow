import Link from "next/link";
import { Logo, Mark } from "@/components/brand";
import { SplitReveal } from "@/components/motion/Reveal";
import { GlowButton } from "@/components/ui";
import { brand } from "@/config/brand";
import { nav } from "./nav";

export function Footer() {
  const socials = Object.entries(brand.socials).filter(([, url]) => url);
  return (
    <footer className="relative overflow-hidden border-t border-line bg-night">
      <div className="glow-orb -bottom-[40vmax] left-1/2 -translate-x-1/2 opacity-70" aria-hidden />
      <section className="relative px-gutter pb-20 pt-28 text-center md:pt-36">
        <Mark className="mx-auto mb-10 h-14 w-14 text-dawn" />
        <SplitReveal className="display mx-auto max-w-[14ch] text-[clamp(2.8rem,8vw,8rem)] text-dawn">
          Let&rsquo;s see your <span className="glow-text">after.</span>
        </SplitReveal>
        <p className="mx-auto mt-8 max-w-md text-lg text-mist">A free preview of your new website, built from what you already have. No payment, no photos needed.</p>
        <div className="mt-10 flex justify-center">
          <GlowButton href="/start">Get my free preview</GlowButton>
        </div>
      </section>

      <div className="relative grid gap-10 border-t border-line px-gutter py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo className="text-dawn" />
          <p className="max-w-sm text-mist">{brand.tagline} You own it, you edit it, it costs $0 a year to run.</p>
        </div>
        <div>
          <p className="label mb-4 text-haze">Explore</p>
          <ul className="grid grid-cols-2 gap-2 text-mist">
            {[...nav, { href: "/start", label: "Free preview" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="ulink hover:text-dawn">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2 text-mist">
          <p className="label mb-4 text-haze">Talk to us</p>
          {brand.email ? (
            <a href={`mailto:${brand.email}`} className="ulink block hover:text-dawn">
              {brand.email}
            </a>
          ) : null}
          {brand.phone ? <p>{brand.phone}</p> : null}
          <Link href="/start" className="ulink block hover:text-dawn">
            Start with the package builder
          </Link>
          {socials.length ? (
            <p className="flex gap-4 pt-2">
              {socials.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noreferrer" className="ulink capitalize hover:text-dawn">
                  {name}
                </a>
              ))}
            </p>
          ) : null}
        </div>
      </div>
      <div className="relative flex flex-col justify-between gap-2 border-t border-line px-gutter py-6 text-sm text-haze sm:flex-row">
        <p>&copy; {new Date().getFullYear()} {brand.name}. {brand.location}.</p>
        <p className="flex gap-5">
          <Link href="/privacy" className="ulink">Privacy</Link>
          <Link href="/terms" className="ulink">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
