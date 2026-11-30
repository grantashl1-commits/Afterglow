"use client";

import Image from "next/image";
import { useState } from "react";
import type { CaseStudy } from "@/content/work";

/** Step through the snapshots taken while the site was built. */
export function BuildTimeline({ frames }: { frames: NonNullable<CaseStudy["timeline"]> }) {
  const [i, setI] = useState(frames.length - 1);
  const f = frames[i];
  return (
    <div>
      <div className="relative overflow-hidden rounded-[20px] border border-line bg-dusk">
        {frames.map((fr, j) => (
          <Image
            key={fr.desktop.src}
            src={fr.desktop.src}
            alt={`${fr.label}: ${fr.note}`}
            width={fr.desktop.width}
            height={fr.desktop.height}
            sizes="(min-width: 1024px) 80vw, 100vw"
            className={`h-auto w-full transition-opacity duration-700 ${j === i ? "relative opacity-100" : "absolute inset-0 opacity-0"}`}
            priority={j === frames.length - 1}
          />
        ))}
      </div>
      <div className="mt-6" role="tablist" aria-label="Build stages">
        <input
          type="range"
          min={0}
          max={frames.length - 1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          className="w-full accent-[#ff6e4a]"
          aria-label="Build stage"
          aria-valuetext={f.label}
        />
        <div className="mt-3 grid gap-2" style={{ gridTemplateColumns: `repeat(${frames.length}, minmax(0, 1fr))` }}>
          {frames.map((fr, j) => (
            <button key={fr.label} role="tab" aria-selected={j === i} onClick={() => setI(j)} className={`text-left text-sm transition-colors ${j === i ? "text-dawn" : "text-haze hover:text-mist"}`}>
              <span className="label block">{String(j + 1).padStart(2, "0")}</span>
              <span className="hidden sm:inline">{fr.label}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-mist">
          <span className="font-semibold text-dawn">{f.label}.</span> {f.note}
        </p>
      </div>
    </div>
  );
}
