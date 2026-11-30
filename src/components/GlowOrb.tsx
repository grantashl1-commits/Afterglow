"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/** A soft glow that drifts toward the cursor inside its section. */
export function GlowOrb({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const parent = el.parentElement!;
    if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 2.2, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 2.2, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.35);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    };
    parent.addEventListener("pointermove", move);
    return () => parent.removeEventListener("pointermove", move);
  }, []);
  return (
    <div className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden ${className}`} aria-hidden>
      <div ref={ref} className="glow-orb" />
    </div>
  );
}
