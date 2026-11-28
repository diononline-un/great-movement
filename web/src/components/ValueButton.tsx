import { ArrowUpRight } from "lucide-react";
import { evidenceById } from "../content/evidence";
import { formatEvidenceValue, statusLabel } from "../content/evidenceFormat";
import { ui } from "../content/locales";
import type { Locale } from "../model/types";

type ValueButtonProps = {
  id: string;
  locale: Locale;
  onOpen: (id: string) => void;
  showStatus?: boolean;
  className?: string;
};

export function ValueButton({ id, locale, onOpen, showStatus = true, className = "" }: ValueButtonProps) {
  const entry = evidenceById[id];
  if (!entry) return null;

  return (
    <button
      type="button"
      className={`value-button ${className}`}
      onClick={() => onOpen(id)}
      aria-label={`${entry.label[locale]}: ${formatEvidenceValue(entry, locale)}. ${ui.evidence[locale]}`}
    >
      <span className="value-button__number">{formatEvidenceValue(entry, locale)}</span>
      {showStatus && <span className={`status status--${entry.status}`}>{statusLabel(entry.status, locale)}</span>}
      <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.7} />
    </button>
  );
}
