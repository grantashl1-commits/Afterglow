"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * The signature before/after slider. Drag the handle (or use the arrow keys);
 * the first time it scrolls into view it wipes across on its own, like
 * turning the lights on.
 */
export function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  start = 50,
  intro = true,
  className = "",
  rounded = "rounded-[22px]",
}: {
  before: ReactNode;
  after: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  start?: number;
  intro?: boolean;
  className?: string;
  rounded?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(intro ? 94 : start);
  const dragging = useRef(false);
  const touched = useRef(false);

  const setFromX = useCallback((clientX: number) => {
    const r = ref.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  // Wipe in once when first seen.
  useEffect(() => {
    if (!intro) return;
    const el = ref.current!;
    if (prefersReducedMotion()) {
      setPos(start);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || touched.current) return;
        io.disconnect();
        const o = { v: 94 };
        gsap.to(o, { v: 6, duration: 1.3, ease: "power3.inOut", onUpdate: () => !touched.current && setPos(o.v) });
        gsap.to(o, { v: start, duration: 1.1, delay: 1.3, ease: "expo.out", onUpdate: () => !touched.current && setPos(o.v) });
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [intro, start]);

  useEffect(() => {
    const move = (e: PointerEvent) => dragging.current && setFromX(e.clientX);
    const up = () => (dragging.current = false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [setFromX]);

  return (
    <div
      ref={ref}
      className={`relative isolate select-none overflow-hidden ${rounded} ${className}`}
      onPointerDown={(e) => {
        touched.current = true;
        dragging.current = true;
        setFromX(e.clientX);
      }}
      style={{ touchAction: "pan-y" }}
    >
      <div className="relative">{after}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden>
        {before}
      </div>

      <span className="label pointer-events-none absolute left-4 top-4 rounded-full bg-night/70 px-3 py-1.5 text-[0.62rem] text-dawn backdrop-blur" style={{ opacity: pos > 12 ? 1 : 0 }}>
        {beforeLabel}
      </span>
      <span className="label pointer-events-none absolute right-4 top-4 rounded-full glow-bg px-3 py-1.5 text-[0.62rem] text-night" style={{ opacity: pos < 88 ? 1 : 0 }}>
        {afterLabel}
      </span>

      {/* Handle: the line from the logo, with a grip */}
      <div className="pointer-events-none absolute inset-y-0 w-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-[2px] bg-dawn shadow-[0_0_24px_rgba(255,110,74,0.9)]" />
        <button
          type="button"
          role="slider"
          aria-label={`${beforeLabel} and ${afterLabel} comparison`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              touched.current = true;
              setPos((p) => Math.min(100, Math.max(0, p + (e.key === "ArrowLeft" ? -5 : 5))));
            }
          }}
          onPointerDown={(e) => {
            e.stopPropagation();
            touched.current = true;
            dragging.current = true;
          }}
          className="pointer-events-auto absolute top-1/2 left-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-dawn/60 bg-night/60 text-dawn shadow-[0_0_40px_rgba(255,110,74,0.55)] backdrop-blur-md"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
