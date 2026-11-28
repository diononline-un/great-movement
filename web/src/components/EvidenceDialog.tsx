import { useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { evidenceById } from "../content/evidence";
import { ui } from "../content/locales";
import { formatEvidenceValue, statusLabel } from "../content/evidenceFormat";
import type { Locale } from "../model/types";

function formatPublicationDate(value: string, locale: Locale) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

type EvidenceDialogProps = {
  evidenceId: string | null;
  locale: Locale;
  onClose: () => void;
  returnFocusTo: HTMLElement | null;
};

export function EvidenceDialog({ evidenceId, locale, onClose, returnFocusTo }: EvidenceDialogProps) {
  const entry = evidenceId ? evidenceById[evidenceId] : null;

  useEffect(() => {
    if (evidenceId || !returnFocusTo) return;
    returnFocusTo.focus({ preventScroll: true });
  }, [evidenceId, returnFocusTo]);

  return (
    <Dialog.Root open={Boolean(entry)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="evidence-overlay" />
        {entry && (
          <Dialog.Content
            className="evidence-dialog"
            aria-describedby="evidence-scope"
            onCloseAutoFocus={(event) => event.preventDefault()}
          >
            <div className="evidence-dialog__topline">
              <span className="eyebrow">{ui.dialogTitle[locale]}</span>
              <Dialog.Close className="icon-button" aria-label={ui.close[locale]}>
                <X aria-hidden="true" size={21} />
              </Dialog.Close>
            </div>
            <Dialog.Title className="evidence-dialog__title">{entry.label[locale]}</Dialog.Title>
            <Dialog.Description className="evidence-dialog__value">
              {formatEvidenceValue(entry, locale)}
            </Dialog.Description>

            <dl className="evidence-meta">
              <div>
                <dt>{ui.status[locale]}</dt>
                <dd><span className={`status status--${entry.status}`}>{statusLabel(entry.status, locale)}</span></dd>
              </div>
              <div>
                <dt>{ui.dataYear[locale]}</dt>
                <dd>{entry.dataYear[locale]}</dd>
              </div>
              <div>
                <dt>{ui.priceYear[locale]}</dt>
                <dd>{entry.priceYear?.[locale] ?? ui.notSpecified[locale]}</dd>
              </div>
              <div>
                <dt>{ui.published[locale]}</dt>
                <dd>{formatPublicationDate(entry.published, locale)}</dd>
              </div>
            </dl>

            <section className="evidence-block" id="evidence-scope">
              <h3>{ui.scope[locale]}</h3>
              <p>{entry.scope[locale]}</p>
            </section>

            {entry.formula && (
              <section className="evidence-block evidence-formula">
                <h3>{ui.formula[locale]}</h3>
                <p>{entry.formula[locale]}</p>
              </section>
            )}

            <section className="evidence-block">
              <h3>{ui.uncertainty[locale]}</h3>
              <p>{entry.uncertainty[locale]}</p>
            </section>

            <a className="source-link evidence-dialog__source" href={entry.source.url} target="_blank" rel="noreferrer">
              <span>
                <small>{entry.source.organisation}</small>
                {entry.source.title}
              </span>
              <ArrowUpRight aria-hidden="true" size={20} />
            </a>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
