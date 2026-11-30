// Packages, add-ons and the client journey. Prices are NZD excluding GST and
// are starting points to test on the first few clients (see README).

import type { IconName } from "@/components/icons";

export type Package = {
  id: "fresh-coat" | "renovation" | "full-rebuild";
  name: string;
  price: number;
  bestFor: string;
  pages: string;
  revisions: number;
  includes: string[];
  highlight?: boolean;
};

export const packages: Package[] = [
  {
    id: "fresh-coat",
    name: "Fresh Coat",
    price: 1200,
    bestFor: "Sole traders and small teams",
    pages: "1 to 4 pages",
    revisions: 2,
    includes: [
      "Glow-up of your existing content",
      "Edit your own words and photos",
      "Contact form to your inbox",
      "Fast on phones, set up for Google",
      "Handover pack + free monitoring",
    ],
  },
  {
    id: "renovation",
    name: "Renovation",
    price: 2400,
    bestFor: "Most trades and small firms",
    pages: "Up to 8 pages",
    revisions: 2,
    highlight: true,
    includes: [
      "Everything in Fresh Coat",
      "Projects or gallery you update yourself",
      "Testimonials + motion design",
      "Google Search Console set up",
      "Email signatures for your team",
      "Recorded training on your own site",
    ],
  },
  {
    id: "full-rebuild",
    name: "Full Rebuild",
    price: 4500,
    bestFor: "Businesses that need a feature",
    pages: "Up to 12 pages",
    revisions: 3,
    includes: [
      "Everything in Renovation",
      "One custom feature: booking, quote builder or client portal",
      "Bespoke animation and storytelling",
      "Priority build slot",
    ],
  },
];

export type AddOnGroup = "Get found" | "Look the part" | "Run the business" | "Site extras";

export type AddOn = {
  id: string;
  name: string;
  what: string;
  price: number | null; // null = quoted
  per?: string;
  group: AddOnGroup;
  icon: IconName;
};

export const addOns: AddOn[] = [
  { id: "gbp", name: "Google Business Profile", what: "Claimed and filled in: services, photos, hours, review link and QR code. You add us as a manager, no passwords.", price: 170, group: "Get found", icon: "globe" },
  { id: "reviews", name: "Review engine", what: "A review-request email and a printed QR card for the van or counter.", price: 127.5, group: "Get found", icon: "chat" },
  { id: "copy", name: "Copy refresh", what: "One page rewritten for clarity and local search.", price: 85, per: "per page", group: "Get found", icon: "edit" },
  { id: "migration", name: "Move + cancel", what: "Redirects from your old site so Google keeps your rankings, and help cancelling Squarespace or Wix.", price: 170, group: "Get found", icon: "arrowUpRight" },
  { id: "brand-kit", name: "Brand mini-kit", what: "Colours, fonts, logo files and a Canva brand kit.", price: 340, group: "Look the part", icon: "glow" },
  { id: "social", name: "Social profile glow-up", what: "Facebook, Instagram and LinkedIn covers, profile images and bios.", price: 255, group: "Look the part", icon: "split" },
  { id: "photos", name: "Photo glow-up", what: "Up to 30 of your existing photos upscaled and colour-matched.", price: 170, group: "Look the part", icon: "preview" },
  { id: "print", name: "Print-ready files", what: "Business cards, vehicle signage or a flyer with a QR code.", price: 127.5, per: "per item", group: "Look the part", icon: "document" },
  { id: "signatures", name: "Email signatures", what: "A branded signature installed in Gmail for up to 5 people.", price: 85, group: "Run the business", icon: "mail" },
  { id: "templates", name: "Branded email templates", what: "Five Gmail templates: quote, follow-up, thank-you, booking, review request.", price: 170, group: "Run the business", icon: "mail" },
  { id: "invoices", name: "Branded invoices + quotes", what: "Xero invoice and quote templates matched to your brand.", price: 127.5, group: "Run the business", icon: "dollar" },
  { id: "email-dns", name: "Domain email + DNS", what: "Google Workspace connected and set up so your email stays out of spam.", price: 127.5, group: "Run the business", icon: "shield" },
  { id: "booking", name: "Online booking", what: "A booking calendar on your site (Cal.com or Calendly).", price: 85, group: "Run the business", icon: "calendar" },
  { id: "payments", name: "Online payments or deposits", what: "Stripe payment links on your site, paid into your own Stripe account.", price: 127.5, group: "Run the business", icon: "pay" },
  { id: "newsletter", name: "Newsletter setup", what: "Send newsletters free to up to 1,000 contacts.", price: 170, group: "Run the business", icon: "mail" },
  { id: "extra-page", name: "Extra page", what: "One more page you can edit yourself.", price: 170, per: "per page", group: "Site extras", icon: "addon" },
  { id: "videos", name: "Tutorial videos", what: "Five short videos recorded in your own editor: change text, swap a photo, add a project.", price: 170, group: "Site extras", icon: "preview" },
  { id: "legal", name: "Privacy + terms pages", what: "Template pages ready for your lawyer to check.", price: 85, group: "Site extras", icon: "document" },
  { id: "bilingual", name: "Bilingual or te reo Māori", what: "A two-language site structure, with translation by a qualified translator.", price: null, group: "Site extras", icon: "globe" },
];

export const addOnGroups: AddOnGroup[] = ["Get found", "Look the part", "Run the business", "Site extras"];

/** The client journey, in plain words. `phase` groups stages for the short version. */
export const journey: { n: number; title: string; you: string; us: string; phase: 1 | 2 | 3 | 4 }[] = [
  { n: 1, phase: 1, title: "Say hello", you: "Tell us what you want with the package builder. Takes three minutes.", us: "We read it the same day." },
  { n: 2, phase: 1, title: "We capture your before", you: "Nothing.", us: "We save how your current site looks today, with speed and search scores." },
  { n: 3, phase: 1, title: "Your free preview", you: "Nothing yet. No payment, no photos needed.", us: "We build a real preview of your new site from your existing content." },
  { n: 4, phase: 1, title: "Love it? Choose", you: "Pick your package and add-ons and accept the preview.", us: "We send a 50% deposit invoice." },
  { n: 5, phase: 2, title: "You're in", you: "Pay the deposit.", us: "Your client portal opens, with a checklist of what we need." },
  { n: 6, phase: 2, title: "Drop in your content", you: "Drag your photos, logo and words into the portal. No email attachments.", us: "We swap the preview content for your real files." },
  { n: 7, phase: 2, title: "Build + revisions", you: "Send one combined list of changes per round.", us: "We build, show you each round and track every change." },
  { n: 8, phase: 3, title: "Your accounts", you: "Create a few free accounts in your name and invite us. A guided 30-minute call.", us: "We set everything up inside your accounts." },
  { n: 9, phase: 3, title: "Go live", you: "Pay the balance and say go.", us: "We move your site, switch your domain and test everything." },
  { n: 10, phase: 3, title: "Handover", you: "Start editing your own site.", us: "Training session, handover pack and how-to videos." },
  { n: 11, phase: 4, title: "Free monitoring", you: "Nothing. Just run your business.", us: "We check your site every night and tell you if anything breaks." },
  { n: 12, phase: 4, title: "Fixes when you need them", you: "Approve a quote if something needs doing.", us: "Fixed and billed by the hour. Nothing monthly, ever." },
];

export const phases = [
  { n: 1, title: "See it first", note: "Free, no commitment" },
  { n: 2, title: "Make it yours", note: "Deposit, content, revisions" },
  { n: 3, title: "Hand over the keys", note: "Your accounts, your site" },
  { n: 4, title: "Run it yourself", note: "We watch your back" },
];

export const runningCosts: { item: string; who: string; cost: string }[] = [
  { item: "Hosting, security certificate", who: "Free plan, your account", cost: "$0" },
  { item: "Content editor for words, photos and videos", who: "Free plan, your account", cost: "$0" },
  { item: "Contact form email", who: "Free plan, your account", cost: "$0" },
  { item: "Your website's code", who: "Free, in your name", cost: "$0" },
  { item: "Nightly monitoring by us", who: "Included with every package", cost: "$0" },
  { item: "Your domain name", who: "Your registrar", cost: "As now" },
  { item: "Google Workspace email, Xero", who: "You, as now", cost: "As now" },
];

export const faqs: { q: string; a: string }[] = [
  { q: "Is the preview really free?", a: "Yes. We build a real preview of your new website from your existing content before you pay anything. If it isn't for you, we delete it after 30 days and you owe nothing." },
  { q: "Who owns the website?", a: "You do. Your website's code, hosting, editor and email accounts are all in your name. We're invited in to help and you can remove us any time without anything breaking." },
  { q: "Can I change things myself?", a: "Yes, that's the point. You edit your words, photos, videos, projects, team and testimonials in a simple editor, and changes go live in about two minutes. We'll train you and give you short how-to videos." },
  { q: "Are there monthly fees?", a: "No. Your site runs on free plans, so it costs $0 a year to run. You keep paying only for things you already have, like your domain name and Google Workspace." },
  { q: "What if something breaks later?", a: `We monitor every site we build, every night, for free. If something needs fixing we quote first, then charge only for the time it takes, at $85 + GST an hour.` },
  { q: "How long does it take?", a: "Your free preview takes a few days. Once you've paid the deposit and sent your content, most sites go live in two to four weeks, depending on how quickly revision rounds come back." },
  { q: "What do you need from me?", a: "To start, just your current website address or social pages. Once you've seen the preview and paid the deposit, you drop your photos, logo and words into your own portal." },
  { q: "Do you need my passwords?", a: "Never. Every service we use has an invite or a manager role, so you stay in control of every login." },
];
