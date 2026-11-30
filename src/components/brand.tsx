import { useId } from "react";
import { brand } from "@/config/brand";

/**
 * The Afterglow mark: a "split sun". The left half is a plain outline (the
 * before), the right half glows (the after), and the line between them is
 * the handle of a before/after slider.
 */
export function Mark({ className = "h-8 w-8", title = brand.name }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 32 32" className={className} role="img" aria-label={title}>
      <defs>
        <linearGradient id={`g${id}`} x1="16" y1="3" x2="30" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffb86b" />
          <stop offset="0.5" stopColor="#ff6e4a" />
          <stop offset="1" stopColor="#d8457f" />
        </linearGradient>
      </defs>
      <path d="M16 3a13 13 0 0 0 0 26" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16 3a13 13 0 0 1 0 26z" fill={`url(#g${id})`} />
      <path d="M16 0.5v31" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "", markClass = "h-7 w-7" }: { className?: string; markClass?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className={markClass} />
      <span className="font-[family-name:var(--font-display)] text-[1.35rem] font-bold leading-none tracking-[-0.04em]">afterglow</span>
    </span>
  );
}
