import { BookOpen, ChevronRight, Clock3, Map, Network, RotateCcw, SlidersHorizontal } from "lucide-react";
import { ui } from "../content/locales";
import { segmentById } from "../content/segments";
import { defaultLevers, emptyLevers } from "../model/transport";
import { getSegmentState, segmentStateLabel } from "../model/segmentState";
import type { Levers, Locale, ScaleId, ScenarioResult, SegmentId, ViewId } from "../model/types";
import { JourneyVisual } from "./JourneyVisual";
import { NetworkVisual, TimeDistanceVisual } from "./SystemVisuals";

const leverCopy = {
  feeder: { title: ui.leverFeeder, description: ui.leverFeederDesc },
  connections: { title: ui.leverConnections, description: ui.leverConnectionsDesc },
  extraService: { title: ui.leverExtraService, description: ui.leverExtraServiceDesc },
  nodeUpgrade: { title: ui.leverNodeUpgrade, description: ui.leverNodeUpgradeDesc },
} as const;

const outcomeCopy = {
  baseline: { title: ui.outcomeBaselineTitle, body: ui.outcomeBaselineBody },
  partial: { title: ui.outcomePartialTitle, body: ui.outcomePartialBody },
  blocked: { title: ui.outcomeBlockedTitle, body: ui.outcomeBlockedBody },
  connected: { title: ui.outcomeConnectedTitle, body: ui.outcomeConnectedBody },
} as const;

type WorkbenchProps = {
  locale: Locale;
  mode: "read" | "operate";
  onModeChange: (mode: "read" | "operate") => void;
  view: ViewId;
  onViewChange: (view: ViewId) => void;
  scale: ScaleId;
  onScaleChange: (scale: ScaleId) => void;
  levers: Levers;
  onLeversChange: (levers: Levers) => void;
  result: ScenarioResult;
  selected: SegmentId;
  onSelect: (id: SegmentId) => void;
  onOpenEvidence: (id: string) => void;
};

export function Workbench(props: WorkbenchProps) {
  const { locale, mode, onModeChange, view, onViewChange, scale, onScaleChange, levers, onLeversChange, result, selected, onSelect, onOpenEvidence } = props;
  const selectedSegment = segmentById[selected];
  const selectedState = getSegmentState(selected, levers, result);
  const outcome = outcomeCopy[result.state];
  const views = [
    { id: "journey" as const, label: ui.journeyView[locale], icon: Map },
    { id: "time" as const, label: ui.timeView[locale], icon: Clock3 },
    { id: "network" as const, label: ui.networkView[locale], icon: Network },
  ];

  const presets = [
    { label: ui.presetBaseline[locale], value: emptyLevers },
    { label: ui.presetFeeder[locale], value: { ...emptyLevers, feeder: true } },
    { label: ui.presetBlocked[locale], value: defaultLevers },
    { label: ui.presetConnected[locale], value: { feeder: true, connections: true, extraService: true, nodeUpgrade: true } },
  ];

  return (
    <section className="workbench-section" id="journey" aria-labelledby="workbench-title">
      <div className="section-heading section-heading--split">
        <div>
          <p className="eyebrow">{ui.workbenchKicker[locale]}</p>
          <h2 id="workbench-title">{ui.workbenchTitle[locale]}</h2>
        </div>
        <button type="button" className="text-action" onClick={() => onModeChange(mode === "read" ? "operate" : "read")}>
          {mode === "read" ? <SlidersHorizontal aria-hidden="true" size={18} /> : <BookOpen aria-hidden="true" size={18} />}
          {mode === "read" ? ui.openScenario[locale] : ui.read[locale]}
        </button>
      </div>

      <div className={`scenario-outcome scenario-outcome--${result.state}`} aria-live="polite">
        <span className="scenario-outcome__marker" aria-hidden="true" />
        <div>
          <strong>{outcome.title[locale]}</strong>
          <p>{outcome.body[locale]}</p>
        </div>
      </div>

      <div className="workbench">
        <div className="visual-panel">
          <div className="visual-toolbar">
            <div className="view-tabs" aria-label={ui.currentSelection[locale]}>
              {views.map(({ id, label, icon: Icon }) => (
                <button key={id} type="button" className={view === id ? "is-active" : ""} onClick={() => onViewChange(id)} aria-pressed={view === id}>
                  <Icon aria-hidden="true" size={17} />
                  {label}
                </button>
              ))}
            </div>
            {view === "network" && (
              <div className="scale-tabs" aria-label={ui.scope[locale]}>
                <button type="button" className={scale === "region" ? "is-active" : ""} onClick={() => onScaleChange("region")} aria-pressed={scale === "region"}>{ui.regionScale[locale]}</button>
                <button type="button" className={scale === "germany" ? "is-active" : ""} onClick={() => onScaleChange("germany")} aria-pressed={scale === "germany"}>{ui.germanyScale[locale]}</button>
              </div>
            )}
          </div>

          <div className={`visual-stage visual-stage--${view}`}>
            {view === "journey" && <JourneyVisual locale={locale} levers={levers} result={result} selected={selected} onSelect={onSelect} />}
            {view === "time" && <TimeDistanceVisual locale={locale} levers={levers} result={result} />}
            {view === "network" && <NetworkVisual locale={locale} scale={scale} levers={levers} result={result} selected={selected} onSelect={onSelect} onOpenEvidence={onOpenEvidence} />}
          </div>

          {view === "journey" && (
            <div className="visual-footer">
              <div className="visual-legend" aria-label={ui.selectSegment[locale]}>
                {(["available", "constrained", "failed", "unknown"] as const).map((state) => (
                  <span key={state}><i className={`legend-mark legend-mark--${state}`} aria-hidden="true" />{segmentStateLabel(state, locale)}</span>
                ))}
              </div>
              <p>{ui.schematicLabel[locale]}</p>
            </div>
          )}
        </div>

        <aside className="inspector-panel" aria-label={ui.inspector[locale]}>
          <div className="inspector-heading">
            <p className="eyebrow">{ui.inspector[locale]}</p>
            <span className={`segment-state segment-state--${selectedState}`}>{segmentStateLabel(selectedState, locale)}</span>
          </div>
          <h3>{selectedSegment.title[locale]}</h3>
          <p className="inspector-role">{selectedSegment.role[locale]}</p>
          <p>{selectedSegment.body[locale]}</p>
          <div className="dependency-note">
            <strong>{ui.dependency[locale]}</strong>
            <p>{selectedSegment.dependency[locale]}</p>
          </div>
          {selectedSegment.source && (
            <a className="source-link" href={selectedSegment.source.url} target="_blank" rel="noreferrer">
              <span><small>{selectedSegment.source.organisation}</small>{ui.openSource[locale]}</span>
              <ChevronRight aria-hidden="true" size={18} />
            </a>
          )}

          {mode === "operate" && (
            <div className="scenario-controls">
              <div className="scenario-controls__heading">
                <div>
                  <p className="eyebrow">{ui.scenarioPanelTitle[locale]}</p>
                  <p>{ui.scenarioPanelBody[locale]}</p>
                </div>
                <button type="button" className="icon-button" onClick={() => onLeversChange(defaultLevers)} aria-label={ui.reset[locale]} title={ui.reset[locale]}>
                  <RotateCcw aria-hidden="true" size={18} />
                </button>
              </div>

              <div className="preset-row" aria-label={ui.presets[locale]}>
                {presets.map((preset) => (
                  <button key={preset.label} type="button" onClick={() => onLeversChange(preset.value)}>{preset.label}</button>
                ))}
              </div>

              <div className="lever-list">
                {(Object.keys(leverCopy) as Array<keyof Levers>).map((key) => {
                  const copy = leverCopy[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      role="switch"
                      aria-checked={levers[key]}
                      className={`lever ${levers[key] ? "is-on" : ""}`}
                      onClick={() => onLeversChange({ ...levers, [key]: !levers[key] })}
                    >
                      <span className="lever__track" aria-hidden="true"><span /></span>
                      <span className="lever__copy">
                        <strong>{copy.title[locale]}</strong>
                        <small>{copy.description[locale]}</small>
                      </span>
                      <span className="lever__state">{levers[key] ? ui.enabled[locale] : ui.disabled[locale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
