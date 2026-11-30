import { brand } from "@/config/brand";
import { addOns, packages, type Package } from "@/content/offer";

export type PackageChoice = Package["id"] | "unsure";
export type UnsureAnswers = { pages: "1-4" | "5-8" | "9+" | ""; feature: boolean; projects: boolean };

/** Suggest a package from three plain questions. */
export function recommend(u: UnsureAnswers): Package["id"] {
  if (u.pages === "9+" || u.feature) return "full-rebuild";
  if (u.pages === "5-8" || u.projects) return "renovation";
  return "fresh-coat";
}

export type QuoteLine = { id: string; name: string; price: number | null };

/** Price a selection. Prices are NZD excl. GST; `null` lines are quoted separately. */
export function priceQuote(choice: PackageChoice, unsure: UnsureAnswers, addOnIds: string[]) {
  const pkgId = choice === "unsure" ? recommend(unsure) : choice;
  const pkg = packages.find((p) => p.id === pkgId)!;
  const lines: QuoteLine[] = [{ id: pkg.id, name: `${pkg.name} package`, price: pkg.price }];
  for (const id of addOnIds) {
    const a = addOns.find((x) => x.id === id);
    if (a) lines.push({ id: a.id, name: a.name, price: a.price });
  }
  const subtotal = lines.reduce((s, l) => s + (l.price ?? 0), 0);
  const gst = Math.round(subtotal * brand.gstRate * 100) / 100;
  const total = Math.round((subtotal + gst) * 100) / 100;
  const deposit = Math.round(total * (brand.depositPercent / 100) * 100) / 100;
  return { pkg, recommended: choice === "unsure", lines, subtotal, gst, total, deposit, hasQuoted: lines.some((l) => l.price === null) };
}
