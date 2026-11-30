import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Terms", robots: { index: false } };

const terms: [string, string][] = [
  ["Free preview", `We build a preview of up to about ${brand.previewHours} hours of work, free and without obligation. Previews are private and deleted after 30 days if you don't go ahead.`],
  ["Deposit and balance", `Accepting your preview starts the build with a ${brand.depositPercent}% deposit. The balance is due before go-live.`],
  ["Ownership", "Once the balance is paid, your website's code, content and accounts are yours. Until then we keep the code in our accounts."],
  ["Revision rounds", "Each package includes a set number of revision rounds. A round is one combined list of changes. Extra rounds are billed at our hourly rate."],
  ["Warranty", `If anything we built doesn't work as agreed in the first ${brand.warrantyDays} days after go-live, we fix it free.`],
  ["After launch", `Fixes and new work are billed at $${brand.hourlyRate} + GST an hour, 30-minute minimum, quoted before we start anything over an hour.`],
  ["Showcase consent", "We only share before and after images of your site with your written permission, which you can withdraw at any time."],
];

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Terms" title="The deal, in plain English." intro="A summary of how we work. Your quote includes the full terms of trade." />
      <section className="px-gutter pb-28">
        <dl className="max-w-3xl divide-y divide-line border-y border-line">
          {terms.map(([k, v]) => (
            <div key={k} className="grid gap-2 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
              <dt className="font-semibold text-dawn">{k}</dt>
              <dd className="leading-relaxed text-mist">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
