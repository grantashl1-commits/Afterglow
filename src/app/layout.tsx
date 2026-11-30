import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  metadataBase: new URL(brand.domain ? `https://${brand.domain}` : process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: `${brand.name} | Website glow-ups for NZ businesses`, template: `%s | ${brand.name}` },
  description: brand.description,
  openGraph: { type: "website", siteName: brand.name, locale: "en_NZ" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#0d0b12" };

// Flags JS before first paint so reveal states apply without a flash; if the
// app hasn't started within 8s (blocked scripts), show everything plainly.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__agReady){d.classList.remove('js')}},8000)})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NZ" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <SmoothScroll>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-dawn focus:px-4 focus:py-2 focus:text-night">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <div className="grain" aria-hidden />
        </SmoothScroll>
      </body>
    </html>
  );
}
