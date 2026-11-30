import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";

export function Eyebrow({ children, className = "", tone = "dark" }: { children: ReactNode; className?: string; tone?: "dark" | "light" }) {
  return (
    <p className={`label flex items-center gap-2.5 ${tone === "dark" ? "text-mist" : "text-ink-soft"} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full glow-bg shadow-[0_0_12px_rgba(255,110,74,0.9)]" aria-hidden />
      {children}
    </p>
  );
}

/** Primary call to action: a pill with a glowing edge. */
export function GlowButton({ href, children, icon = "arrow", className = "" }: { href: string; children: ReactNode; icon?: IconName; className?: string }) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center gap-3 rounded-full p-[1.5px] glow-bg shadow-[0_10px_40px_-10px_rgba(255,110,74,0.7)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 ${className}`}
    >
      <span className="inline-flex items-center gap-3 rounded-full bg-night px-6 py-3.5 text-[0.98rem] font-medium text-dawn transition-colors duration-500 group-hover:bg-transparent group-hover:text-night">
        {children}
        <Icon name={icon} size={18} className="transition-transform duration-500 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function GhostButton({ href, children, tone = "dark", className = "" }: { href: string; children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-[0.98rem] font-medium transition-colors duration-500 ${
        tone === "dark" ? "border-dawn/25 text-dawn hover:border-dawn hover:bg-dawn hover:text-night" : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper"
      } ${className}`}
    >
      {children}
    </Link>
  );
}

export function SectionTitle({ eyebrow, children, tone = "dark", className = "" }: { eyebrow: string; children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <div className={className}>
      <Eyebrow tone={tone} className="mb-5">
        {eyebrow}
      </Eyebrow>
      <h2 className={`display text-[clamp(2.4rem,5.6vw,5.4rem)] ${tone === "dark" ? "text-dawn" : "text-ink"}`}>{children}</h2>
    </div>
  );
}
