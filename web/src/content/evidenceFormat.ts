import type { EvidenceEntry } from "./evidence";
import { ui } from "./locales";
import type { EvidenceStatus, Locale } from "../model/types";

export function formatEvidenceValue(entry: EvidenceEntry, locale: Locale) {
  const number = new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-GB", {
    maximumFractionDigits: entry.format === "percent" ? 0 : 2,
  });
  const prefix = entry.qualifier && entry.qualifierPosition !== "suffix" ? `${entry.qualifier[locale]} ` : "";
  const suffix = entry.qualifier && entry.qualifierPosition === "suffix" ? ` ${entry.qualifier[locale]}` : "";

  switch (entry.format) {
    case "millionEur":
      return locale === "de"
        ? `${prefix}${number.format(entry.value)} Mio. €${suffix}`
        : `${prefix}€${number.format(entry.value)} million${suffix}`;
    case "billionEur":
      return locale === "de"
        ? `${prefix}${number.format(entry.value)} Mrd. €${suffix}`
        : `${prefix}€${number.format(entry.value)} billion${suffix}`;
    case "percent":
      return `${prefix}${new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-GB", { style: "percent", maximumFractionDigits: 0 }).format(entry.value)}${suffix}`;
    case "integer":
      return `${prefix}${number.format(entry.value)}${suffix}`;
  }
}

export function statusLabel(status: EvidenceStatus, locale: Locale) {
  const key = {
    documented: "statusDocumented",
    derived: "statusDerived",
    assumption: "statusAssumption",
  } as const;
  return ui[key[status]][locale];
}
