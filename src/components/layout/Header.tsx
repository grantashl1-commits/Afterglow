"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand";
import { Icon } from "@/components/icons";
import { useLenis } from "@/components/motion/SmoothScroll";
import { nav } from "./nav";


export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const onStart = pathname.startsWith("/start");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 30);
      if (Math.abs(y - last) > 6) setHidden(y > last && y > 300);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open, lenis]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-700 ease-[var(--ease-out-expo)] ${hidden && !open ? "-translate-y-full" : ""} ${
        solid || open ? "bg-night/75 backdrop-blur-xl" : ""
      }`}
    >
      <div className="flex h-[var(--header-h)] items-center justify-between px-gutter">
        <Link href="/" aria-label="Afterglow home" className="text-dawn">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-line bg-dusk/60 p-1 backdrop-blur md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-4 py-2 text-[0.9rem] transition-colors duration-300 ${pathname.startsWith(n.href) ? "bg-plum text-dawn" : "text-mist hover:text-dawn"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {!onStart ? (
            <Link
              href="/start"
              className="hidden rounded-full glow-bg px-5 py-2.5 text-[0.9rem] font-semibold text-night shadow-[0_8px_30px_-8px_rgba(255,110,74,0.8)] transition-transform duration-500 hover:-translate-y-0.5 sm:inline-flex"
            >
              Get my free preview
            </Link>
          ) : null}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-dawn md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`md:hidden ${open ? "block" : "hidden"} h-[calc(100svh-var(--header-h))] overflow-y-auto px-gutter pb-10`}>
        <ul className="mt-6 space-y-1">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="display block py-2 text-[2.6rem] text-dawn">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/start" className="mt-8 flex items-center justify-center gap-2 rounded-full glow-bg px-6 py-4 font-semibold text-night">
          Get my free preview <Icon name="arrow" size={18} />
        </Link>
      </div>
    </header>
  );
}
