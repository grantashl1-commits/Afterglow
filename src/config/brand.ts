// Afterglow brand + business settings. Everything on the site reads from here.
// Values marked TODO need confirming before launch.

export const brand = {
  name: "Afterglow",
  tagline: "Website glow-ups for New Zealand businesses.",
  description:
    "We rebuild small-business websites, show you the result free before you pay a cent, then hand you a site you own, edit yourself and run for $0 a year.",
  // TODO: set once the domain is registered; leave blank to hide.
  domain: "",
  email: "",
  phone: "",
  location: "Aotearoa New Zealand",
  socials: {
    instagram: "",
    facebook: "",
    linkedin: "",
    tiktok: "",
  },
  // TODO: GST number once registered; shown on invoices and the packages page.
  gstNumber: "",
  hourlyRate: 85,
  gstRate: 0.15,
  depositPercent: 50,
  previewHours: 3,
  warrantyDays: 30,
} as const;

export const incGst = (exGst: number) => Math.round(exGst * (1 + brand.gstRate) * 100) / 100;
export const nzd = (n: number, cents = false) =>
  new Intl.NumberFormat("en-NZ", { style: "currency", currency: "NZD", minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 }).format(n);
