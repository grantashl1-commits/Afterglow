import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Privacy", robots: { index: false } };

const sections: [string, string][] = [
  ["What we collect", "The details you give us in the package builder or by email: your name, business, contact details, website and social links, and what you'd like built. When you've agreed to it, we also capture public pages of your current website to build your preview."],
  ["Why", "To prepare your free preview, talk to you about it, and, if you go ahead, deliver and support your website. We don't sell or share your details for marketing."],
  ["Where it's kept", "In our email and project tools, and in the private client portal once you're a client. Files you upload are stored privately and only used for your website."],
  ["Previews", "Previews are private and hidden from search engines. If you don't go ahead, we delete your preview and captures after 30 days."],
  ["Showcasing", "We only share before and after images of your website if you've given permission, and you can withdraw it at any time."],
  ["Your rights", "Under the New Zealand Privacy Act 2020 you can ask to see or correct the information we hold about you, or ask us to delete it."],
];

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Your details, handled with care." />
      <section className="px-gutter pb-28">
        <div className="max-w-3xl space-y-10">
          {sections.map(([h, b]) => (
            <div key={h}>
              <h2 className="text-2xl font-semibold text-dawn">{h}</h2>
              <p className="mt-3 text-lg leading-relaxed text-mist">{b}</p>
            </div>
          ))}
          <p className="text-mist">Questions? {brand.email ? <a className="underline" href={`mailto:${brand.email}`}>{brand.email}</a> : "Get in touch through the package builder."}</p>
        </div>
      </section>
    </>
  );
}
