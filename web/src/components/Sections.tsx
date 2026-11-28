import { ArrowUpRight, Building2, CircleDollarSign, Users } from "lucide-react";
import { evidenceEntries } from "../content/evidence";
import { ui } from "../content/locales";
import { statusLabel } from "../content/evidenceFormat";
import { pathways } from "../content/pathways";
import type { Levers, Locale, Maturity, ScenarioResult } from "../model/types";
import { ValueButton } from "./ValueButton";

function maturityLabel(maturity: Maturity, locale: Locale) {
  const key = {
    proven: "maturityProven",
    pilot: "maturityPilot",
    research: "maturityResearch",
    speculative: "maturitySpeculative",
  } as const;
  return ui[key[maturity]][locale];
}

type LedgersProps = {
  locale: Locale;
  levers: Levers;
  result: ScenarioResult;
  onOpenEvidence: (id: string) => void;
};

export function Ledgers({ locale, levers, result, onOpenEvidence }: LedgersProps) {
  return (
    <>
      <section className="ledger-section" id="ledgers" aria-labelledby="ledger-title">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">{ui.ledgerKicker[locale]}</p>
            <h2 id="ledger-title">{ui.ledgerTitle[locale]}</h2>
          </div>
          <p>{ui.ledgerBody[locale]}</p>
        </div>

        <div className="ledger-grid">
          <article className="ledger ledger--public">
            <div className="ledger__title"><CircleDollarSign aria-hidden="true" size={21} /><h3>{ui.publicLedger[locale]}</h3></div>
            <div className="ledger__state">
              <strong>{ui.incomplete[locale]}</strong>
              <span>{ui.paybackIncomplete[locale]}</span>
            </div>
            <p>{ui.publicLedgerNote[locale]}</p>
            <div className="reference-ledger">
              <h4>{ui.regionalReference[locale]}</h4>
              <div className="reference-row">
                <span>{ui.grossAnnual[locale]}<small>{ui.perYear[locale]}</small></span>
                <ValueButton id="sprinti-gross" locale={locale} onOpen={onOpenEvidence} showStatus />
              </div>
              <div className="reference-row">
                <span>{ui.identifiedSavings[locale]}<small>{ui.perYear[locale]}</small></span>
                <ValueButton id="sprinti-savings" locale={locale} onOpen={onOpenEvidence} showStatus />
              </div>
              <div className="reference-row reference-row--total">
                <span>{ui.residualAnnual[locale]}<small>{ui.perYear[locale]}</small></span>
                <ValueButton id="sprinti-residual" locale={locale} onOpen={onOpenEvidence} showStatus />
              </div>
            </div>
            <div className="payback-line">
              <span>{ui.publicPayback[locale]}</span>
              <strong>{result.payback.kind === "incomplete" ? ui.incomplete[locale] : ui.notMonetised[locale]}</strong>
            </div>
          </article>

          <article className="ledger ledger--households">
            <div className="ledger__title"><Users aria-hidden="true" size={21} /><h3>{ui.householdLedger[locale]}</h3></div>
            {levers.feeder ? (
              <>
                <p className="ledger__kicker">{ui.selfReported[locale]}</p>
                <div className="household-figure">
                  <ValueButton id="difu-car" locale={locale} onOpen={onOpenEvidence} showStatus />
                  <p>{ui.carReplaced[locale]}</p>
                </div>
                <div className="household-figure">
                  <ValueButton id="difu-no-trip" locale={locale} onOpen={onOpenEvidence} showStatus />
                  <p>{ui.tripNotMade[locale]}</p>
                </div>
                <div className="survey-base">
                  <span>{ui.surveyBase[locale]}</span>
                  <span>n = <ValueButton id="difu-sample" locale={locale} onOpen={onOpenEvidence} showStatus /></span>
                </div>
              </>
            ) : (
              <div className="ledger__state"><strong>{ui.noModelledChange[locale]}</strong></div>
            )}
            <p>{ui.householdNote[locale]}</p>
          </article>

          <article className="ledger ledger--society">
            <div className="ledger__title"><Building2 aria-hidden="true" size={21} /><h3>{ui.societyLedger[locale]}</h3></div>
            <div className="ledger__state"><strong>{ui.notMonetised[locale]}</strong><span>{ui.legendUnknown[locale]}</span></div>
            <div className="society-diagram" aria-hidden="true">
              <span>{locale === "de" ? "Zugang" : "Access"}</span>
              <i>+</i>
              <span>{locale === "de" ? "neue Wege" : "new trips"}</span>
              <i>−</i>
              <span>{locale === "de" ? "Leerfahrten" : "empty running"}</span>
              <b>= ?</b>
            </div>
            <p>{ui.societyNote[locale]}</p>
          </article>
        </div>
      </section>

      <section className="effects-section" aria-labelledby="effects-title">
        <div className="section-heading">
          <p className="eyebrow">{ui.effectsKicker[locale]}</p>
          <h2 id="effects-title">{ui.effectsTitle[locale]}</h2>
        </div>
        <div className="effects-grid">
          {[
            { title: ui.shortTerm[locale], body: ui.shortTermBody[locale] },
            { title: ui.mediumTerm[locale], body: ui.mediumTermBody[locale] },
            { title: ui.longTerm[locale], body: ui.longTermBody[locale] },
          ].map((item) => (
            <article key={item.title}>
              <span className="effects-marker" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function Pathways({ locale }: { locale: Locale }) {
  return (
    <section className="pathways-section" id="pathways" aria-labelledby="pathways-title">
      <div className="section-heading section-heading--split">
        <div>
          <p className="eyebrow">{ui.pathwaysKicker[locale]}</p>
          <h2 id="pathways-title">{ui.pathwaysTitle[locale]}</h2>
        </div>
        <p>{ui.pathwaysBody[locale]}</p>
      </div>
      <div className="pathway-list">
        {pathways.map((pathway) => (
          <details key={pathway.id} className="pathway">
            <summary>
              <span className="pathway__title">{pathway.title[locale]}</span>
              <span className={`maturity maturity--${pathway.maturity}`}><small>{ui.maturityLabel[locale]}</small>{maturityLabel(pathway.maturity, locale)}</span>
              <span className="pathway__toggle" aria-hidden="true">+</span>
            </summary>
            <div className="pathway__content">
              <div><h3>{locale === "de" ? "Einsatz" : "Use case"}</h3><p>{pathway.useCase[locale]}</p></div>
              <div><h3>{ui.dependency[locale]}</h3><p>{pathway.prerequisite[locale]}</p></div>
              <div><h3>{ui.counterargument[locale]}</h3><p>{pathway.counterargument[locale]}</p></div>
              <a className="source-link" href={pathway.source.url} target="_blank" rel="noreferrer">
                <span><small>{pathway.source.organisation}</small>{pathway.source.title}</span><ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function EvidenceRegister({ locale, onOpenEvidence }: { locale: Locale; onOpenEvidence: (id: string) => void }) {
  return (
    <section className="evidence-section" id="evidence" aria-labelledby="evidence-title">
      <div className="section-heading section-heading--split">
        <div>
          <p className="eyebrow">{ui.evidenceKicker[locale]}</p>
          <h2 id="evidence-title">{ui.evidenceTitle[locale]}</h2>
        </div>
        <p>{ui.evidenceBody[locale]}</p>
      </div>
      <div className="evidence-table" role="table" aria-label={ui.evidenceTitle[locale]}>
        <div className="evidence-table__header" role="row">
          <span role="columnheader">{ui.tableFigure[locale]}</span>
          <span role="columnheader">{ui.tableStatus[locale]}</span>
          <span role="columnheader">{ui.tableScope[locale]}</span>
          <span role="columnheader">{ui.tableSource[locale]}</span>
        </div>
        {evidenceEntries.map((entry) => (
          <div className="evidence-table__row" role="row" key={entry.id}>
            <div role="cell" data-label={ui.tableFigure[locale]}>
              <strong>{entry.shortLabel[locale]}</strong>
              <ValueButton id={entry.id} locale={locale} onOpen={onOpenEvidence} />
            </div>
            <div role="cell" data-label={ui.tableStatus[locale]}><span className={`status status--${entry.status}`}>{statusLabel(entry.status, locale)}</span></div>
            <p role="cell" data-label={ui.tableScope[locale]}>{entry.scope[locale]}</p>
            <a role="cell" data-label={ui.tableSource[locale]} href={entry.source.url} target="_blank" rel="noreferrer">
              {entry.source.organisation}<ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
