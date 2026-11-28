import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, BookOpen, Github, SlidersHorizontal } from "lucide-react";
import { EvidenceDialog } from "./components/EvidenceDialog";
import { EvidenceRegister, Ledgers, Pathways } from "./components/Sections";
import { Workbench } from "./components/Workbench";
import { ui } from "./content/locales";
import { defaultLevers, evaluateWunstorfScenario } from "./model/transport";
import type { Levers, Locale, ScaleId, SegmentId, ViewId } from "./model/types";

export default function App() {
  const [locale, setLocale] = useState<Locale>("de");
  const [mode, setMode] = useState<"read" | "operate">("read");
  const [view, setView] = useState<ViewId>("journey");
  const [scale, setScale] = useState<ScaleId>("region");
  const [levers, setLevers] = useState<Levers>(defaultLevers);
  const [selected, setSelected] = useState<SegmentId>("trunk");
  const [evidenceId, setEvidenceId] = useState<string | null>(null);
  const [evidenceTrigger, setEvidenceTrigger] = useState<HTMLElement | null>(null);
  const result = useMemo(() => evaluateWunstorfScenario(levers), [levers]);

  const openEvidence = (id: string) => {
    setEvidenceTrigger(document.activeElement as HTMLElement);
    setEvidenceId(id);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = locale === "de"
      ? "Great Movement — Wunstorf → Hannover prüfen"
      : "Great Movement — Inspect Wunstorf → Hannover";
  }, [locale]);

  return (
    <>
      <a className="skip-link" href="#main-content">{ui.skipContent[locale]}</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Great Movement">
          <span className="brand__mark" aria-hidden="true"><i /><i /><i /></span>
          <span><strong>GREAT MOVEMENT</strong><small>{ui.brandDescriptor[locale]}</small></span>
        </a>
        <nav className="main-nav" aria-label={locale === "de" ? "Hauptnavigation" : "Main navigation"}>
          <a href="#journey">{ui.navJourney[locale]}</a>
          <a href="#ledgers">{ui.navLedgers[locale]}</a>
          <a href="#pathways">{ui.navPathways[locale]}</a>
          <a href="#evidence">{ui.navEvidence[locale]}</a>
        </nav>
        <div className="header-controls">
          <div className="locale-control" aria-label={ui.languageLabel[locale]}>
            <button type="button" className={locale === "de" ? "is-active" : ""} onClick={() => setLocale("de")} aria-pressed={locale === "de"}>DE</button>
            <button type="button" className={locale === "en" ? "is-active" : ""} onClick={() => setLocale("en")} aria-pressed={locale === "en"}>EN</button>
          </div>
          <button type="button" className={`mode-control ${mode === "operate" ? "is-active" : ""}`} onClick={() => setMode(mode === "read" ? "operate" : "read")} aria-label={ui.modeLabel[locale]}>
            {mode === "read" ? <SlidersHorizontal aria-hidden="true" size={17} /> : <BookOpen aria-hidden="true" size={17} />}
            <span>{mode === "read" ? ui.operate[locale] : ui.read[locale]}</span>
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__title-block">
            <p className="eyebrow">{ui.heroKicker[locale]}</p>
            <h1 id="hero-title"><span>{ui.heroTitleA[locale]}</span>{ui.heroTitleB[locale]}</h1>
          </div>
          <div className="hero__intro">
            <h2>{ui.heroQuestion[locale]}</h2>
            <p>{ui.heroBody[locale]}</p>
            <div className="hero__actions">
              <a className="primary-action" href="#journey">{ui.heroPrimary[locale]}<ArrowDown aria-hidden="true" size={18} /></a>
              <a className="secondary-action" href="#evidence">{ui.heroSecondary[locale]}<ArrowUpRight aria-hidden="true" size={17} /></a>
            </div>
          </div>
          <p className="hero__note">{ui.modelNote[locale]}</p>
        </section>

        <Workbench
          locale={locale}
          mode={mode}
          onModeChange={setMode}
          view={view}
          onViewChange={setView}
          scale={scale}
          onScaleChange={setScale}
          levers={levers}
          onLeversChange={setLevers}
          result={result}
          selected={selected}
          onSelect={setSelected}
          onOpenEvidence={openEvidence}
        />

        <Ledgers locale={locale} levers={levers} result={result} onOpenEvidence={openEvidence} />
        <Pathways locale={locale} />
        <EvidenceRegister locale={locale} onOpenEvidence={openEvidence} />
      </main>

      <footer className="site-footer">
        <div>
          <h2>{ui.footerTitle[locale]}</h2>
          <p>{ui.footerBody[locale]}</p>
        </div>
        <div className="footer-links">
          <a href="https://github.com/diononline-un/great-movement" target="_blank" rel="noreferrer"><Github aria-hidden="true" size={18} />{ui.repoLink[locale]}<ArrowUpRight aria-hidden="true" size={15} /></a>
          <a href="#top"><ArrowUp aria-hidden="true" size={17} />{ui.backToTop[locale]}</a>
        </div>
      </footer>

      <EvidenceDialog evidenceId={evidenceId} locale={locale} onClose={() => setEvidenceId(null)} returnFocusTo={evidenceTrigger} />
    </>
  );
}
