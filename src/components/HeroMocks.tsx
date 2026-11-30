import { Icon } from "@/components/icons";

/** Browser chrome around a screenshot or mock. */
export function BrowserFrame({ children, url = "yourbusiness.co.nz", dark = true }: { children: React.ReactNode; url?: string; dark?: boolean }) {
  return (
    <div className={`overflow-hidden ${dark ? "bg-plum" : "bg-[#e9e4dc]"}`}>
      <div className={`flex items-center gap-3 px-4 py-2.5 ${dark ? "border-b border-line" : "border-b border-black/10"}`}>
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff6e4a]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffb86b]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-haze/60" />
        </span>
        <span className={`label mx-auto truncate rounded-full px-4 py-1 text-[0.6rem] normal-case tracking-normal ${dark ? "bg-night/60 text-haze" : "bg-white/70 text-black/50"}`}>{url}</span>
      </div>
      {children}
    </div>
  );
}

/**
 * Illustration only: a typical tired small-business site, for the hero slider.
 * The business is fictional.
 */
export function MockBefore() {
  return (
    <div className="aspect-[16/10] w-full bg-[#dcdcd6] font-serif text-[#222]" style={{ fontFamily: "Times New Roman, Times, serif" }}>
      <div className="flex items-center justify-between bg-[#2b4c7e] px-[3%] py-[1.6%] text-white">
        <span className="text-[clamp(0.7rem,1.6vw,1.35rem)] font-bold">SOUTHSIDE PLUMBING &amp; GAS LTD</span>
        <span className="hidden text-[clamp(0.5rem,0.9vw,0.8rem)] underline sm:block">Home | About Us | Services | Gallery | Contact Us</span>
      </div>
      <div className="bg-[#f4d03f] px-[3%] py-[0.8%] text-center text-[clamp(0.5rem,0.95vw,0.85rem)] font-bold text-[#8b0000]">
        *** NOW OFFERING GAS FITTING *** CALL TODAY ***
      </div>
      <div className="grid grid-cols-[1.3fr_1fr] gap-[3%] px-[4%] py-[3%]">
        <div>
          <p className="text-[clamp(0.9rem,2.4vw,2rem)] font-bold leading-tight text-[#2b4c7e]">Welcome to our website!!</p>
          <p className="mt-[3%] text-[clamp(0.5rem,1vw,0.9rem)] leading-snug">
            Southside Plumbing has been servicing the area for many years. We do all types of plumbing work including hot water cylinders, blocked drains,
            bathroom renovations and much much more. No job too big or too small!! Please feel free to contact us using the details below.
          </p>
          <p className="mt-[3%] text-[clamp(0.5rem,1vw,0.9rem)] text-[#1a0dab] underline">Click here for our services</p>
          <p className="mt-[5%] text-[clamp(0.45rem,0.8vw,0.75rem)] text-[#555]">Visitors: 004127 &nbsp;|&nbsp; Last updated: March 2016</p>
        </div>
        <div className="flex aspect-[4/3] items-center justify-center border-2 border-dashed border-[#999] bg-[#c8c8c0] text-[clamp(0.5rem,1vw,0.85rem)] text-[#777]">
          photo_coming_soon.jpg
        </div>
      </div>
      <div className="mx-[4%] border-t border-[#aaa] pt-[1.5%] text-center text-[clamp(0.45rem,0.8vw,0.7rem)] text-[#666]">
        Copyright 2016 | Best viewed in Internet Explorer | Site by Cousin Dave
      </div>
    </div>
  );
}

/** Illustration only: the same fictional business after a glow-up. */
export function MockAfter() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0f1418] text-[#eef2f0]">
      {/* "Photo": a moody bathroom made from light and shapes */}
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute inset-y-0 left-0 w-[58%] bg-[radial-gradient(circle_at_40%_35%,#3c5a63_0%,#1c2a30_45%,#0f1418_75%)]" />
        <div className="absolute left-[12%] top-[16%] h-[54%] w-[26%] rounded-t-full border border-white/15 bg-[linear-gradient(180deg,rgba(255,184,107,0.35),rgba(15,20,24,0))]" />
        <div className="absolute bottom-[14%] left-[8%] h-[16%] w-[38%] rounded-[40%] bg-[linear-gradient(180deg,#e9eef0,#9fb1b6)] opacity-80" />
        <div className="absolute inset-0 bg-[linear-gradient(270deg,#0f1418_40%,rgba(15,20,24,0.4)_62%,transparent)]" />
      </div>
      <div className="relative flex h-full flex-col justify-between p-[4%]">
        <div className="flex items-center justify-between">
          <span className="text-[clamp(0.6rem,1.3vw,1.1rem)] font-bold tracking-tight">southside<span className="text-[#5fd0c5]">.</span></span>
          <span className="hidden gap-[1.2em] text-[clamp(0.45rem,0.85vw,0.75rem)] text-white/70 sm:flex">
            <span>Services</span>
            <span>Our work</span>
            <span>Reviews</span>
            <span className="rounded-full bg-[#5fd0c5] px-[0.9em] py-[0.25em] font-semibold text-[#0f1418]">Book online</span>
          </span>
        </div>
        <div className="ml-auto w-[46%]">
          <p className="text-[clamp(0.45rem,0.85vw,0.75rem)] uppercase tracking-[0.2em] text-[#5fd0c5]">Plumbing + gas, Southside</p>
          <p className="mt-[0.4em] font-[family-name:var(--font-display)] text-[clamp(1.1rem,4.1vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            Hot water, sorted today.
          </p>
          <div className="mt-[1.2em] flex items-center gap-[0.8em] text-[clamp(0.45rem,0.9vw,0.8rem)]">
            <span className="rounded-full bg-[#5fd0c5] px-[1.1em] py-[0.55em] font-semibold text-[#0f1418]">Book a plumber</span>
            <span className="text-white/70">Same-day callouts</span>
          </div>
        </div>
        <div className="flex justify-end gap-[3%] text-[clamp(0.45rem,0.8vw,0.72rem)] text-white/60">
          <span className="flex items-center gap-1">
            <Icon name="check" size={12} /> Licensed gasfitter
          </span>
          <span className="flex items-center gap-1">
            <Icon name="check" size={12} /> Fixed quotes
          </span>
        </div>
      </div>
    </div>
  );
}
