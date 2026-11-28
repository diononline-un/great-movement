import { ui } from "../content/locales";
import type { Levers, Locale, ScaleId, ScenarioResult, SegmentId } from "../model/types";
import { ValueButton } from "./ValueButton";

type TimeDistanceProps = {
  locale: Locale;
  levers: Levers;
  result: ScenarioResult;
};

export function TimeDistanceVisual({ locale, levers, result }: TimeDistanceProps) {
  const blocked = result.state === "blocked";
  const coordinated = levers.feeder && levers.connections;
  const scenarioPath = coordinated
    ? "M150 350 L285 285 L355 285 L545 175 L615 175 L790 65"
    : "M150 350 L350 265 L425 265 L610 170 L665 170 L790 65";

  return (
    <div className="time-visual">
      <svg viewBox="0 0 900 430" role="img" aria-label={ui.timeView[locale]}>
        {[150, 280, 410, 540, 670, 790].map((x) => <line key={x} x1={x} y1="45" x2={x} y2="370" className="svg-grid" />)}
        {[65, 175, 285, 350].map((y) => <line key={y} x1="130" y1={y} x2="815" y2={y} className="svg-grid" />)}
        <text x="22" y="70" className="svg-axis-label">{locale === "de" ? "Hannover" : "Hannover"}</text>
        <text x="22" y="180" className="svg-axis-label">Wunstorf</text>
        <text x="22" y="290" className="svg-axis-label">{locale === "de" ? "Feeder" : "Feeder"}</text>
        <text x="22" y="355" className="svg-axis-label">{locale === "de" ? "Start" : "Origin"}</text>
        <text x="150" y="405" className="svg-axis-title">{locale === "de" ? "früher" : "earlier"}</text>
        <text x="735" y="405" className="svg-axis-title">{locale === "de" ? "später" : "later"}</text>
        <path d="M150 350 L350 265 L425 265 L610 170 L665 170 L790 65" className="svg-time-reference" />
        <path d={scenarioPath} className={`svg-time-scenario ${blocked ? "is-blocked" : ""}`} />
        {blocked && (
          <g>
            <path d="M615 175 L690 225" className="svg-time-blocked" />
            <circle cx="690" cy="225" r="18" className="svg-time-stop" />
            <path d="M682 217 L698 233 M698 217 L682 233" className="svg-time-cross" />
            <text x="520" y="260" className="svg-failure-label">{locale === "de" ? "Trasse nicht verfügbar" : "Train path unavailable"}</text>
          </g>
        )}
        <g transform="translate(150 20)">
          <line x1="0" y1="0" x2="34" y2="0" className="svg-time-reference" />
          <text x="44" y="5" className="svg-axis-title">{ui.baselineLabel[locale]}</text>
          <line x1="210" y1="0" x2="244" y2="0" className="svg-time-scenario" />
          <text x="254" y="5" className="svg-axis-title">{ui.scenarioLabel[locale]}</text>
        </g>
      </svg>
      <details className="chart-text-alternative">
        <summary>{ui.chartTextAlternative[locale]}</summary>
        <ol>
          <li><span>{locale === "de" ? "Start und Feeder" : "Origin and feeder"}</span><strong>{levers.feeder ? ui.legendAvailable[locale] : ui.legendUnknown[locale]}</strong></li>
          <li><span>{locale === "de" ? "Wunstorf und Anschluss" : "Wunstorf and connection"}</span><strong>{levers.connections ? ui.legendAvailable[locale] : ui.legendConstrained[locale]}</strong></li>
          <li><span>{locale === "de" ? "Hauptstrecke nach Hannover" : "Trunk rail to Hannover"}</span><strong>{blocked ? ui.legendFailed[locale] : levers.extraService && levers.nodeUpgrade ? ui.legendAvailable[locale] : ui.legendConstrained[locale]}</strong></li>
        </ol>
      </details>
      <p className="visual-caption">{ui.timeDisclaimer[locale]}</p>
    </div>
  );
}

type NetworkVisualProps = {
  locale: Locale;
  scale: ScaleId;
  levers: Levers;
  result: ScenarioResult;
  selected: SegmentId;
  onSelect: (id: SegmentId) => void;
  onOpenEvidence: (id: string) => void;
};

export function NetworkVisual({ locale, scale, levers, result, selected, onSelect, onOpenEvidence }: NetworkVisualProps) {
  if (scale === "germany") {
    return (
      <div className="national-visual">
        <svg viewBox="0 0 900 390" role="img" aria-label={ui.germanyTitle[locale]}>
          <path d="M390 35 L520 55 L650 120 L720 205 L650 330 L500 355 L350 325 L205 245 L170 145 L260 65 Z" className="svg-country" />
          <path d="M325 95 L430 145 L540 215 L570 300 M430 145 L275 230 M540 215 L695 185 M430 145 L390 315" className="svg-national-corridor" />
          <path d="M325 95 L540 215 M275 230 L570 300" className="svg-national-corridor svg-national-corridor--secondary" />
          {[
            [325, 95, "Hamburg"], [430, 145, "Hannover"], [275, 230, "Ruhr"], [540, 215, "Leipzig"], [570, 300, "München"], [390, 315, "Stuttgart"], [695, 185, "Berlin"],
          ].map(([x, y, city]) => (
            <g key={city} transform={`translate(${x} ${y})`}>
              <circle r={city === "Hannover" ? 12 : 7} className={city === "Hannover" ? "svg-city svg-city--selected" : "svg-city"} />
              <text x="15" y="5" className="svg-city-label">{city}</text>
            </g>
          ))}
        </svg>
        <div className="national-message">
          <span className="status status--assumption">{ui.incomplete[locale]}</span>
          <h3>{ui.germanyTitle[locale]}</h3>
          <p>{ui.germanyBody[locale]}</p>
        </div>
        <div className="national-finance">
          <h3>{ui.nationalFinanceTitle[locale]}</h3>
          <p>{ui.nationalFinanceBody[locale]}</p>
          <div className="national-finance__values">
            <div><span>{ui.publicRevenue[locale]}</span><ValueButton id="de-revenue-2025" locale={locale} onOpen={onOpenEvidence} /></div>
            <div><span>{ui.publicSpending[locale]}</span><ValueButton id="de-spending-2025" locale={locale} onOpen={onOpenEvidence} /></div>
            <div><span>{ui.publicDeficit[locale]}</span><ValueButton id="de-deficit-2025" locale={locale} onOpen={onOpenEvidence} /></div>
          </div>
        </div>
      </div>
    );
  }

  const blocked = result.state === "blocked";
  return (
    <div className="network-visual">
      <svg viewBox="0 0 900 430" role="img" aria-label={ui.networkDisclaimer[locale]}>
        <path d="M40 210 L280 210 M620 210 L860 210 M430 80 L430 150 M430 285 L430 380" className="svg-national-corridor" />
        <path d="M40 240 L280 240 M620 240 L860 240" className="svg-national-corridor svg-national-corridor--secondary" />
        <rect x="280" y="135" width="340" height="150" className="svg-station" />
        <text x="304" y="164" className="svg-station-title">HANNOVER HBF</text>
        {[190, 215, 240, 265].map((y) => <line key={y} x1="300" y1={y} x2="600" y2={y} className="svg-node-track" />)}
        {levers.nodeUpgrade && (
          <g>
            <line x1="300" y1="295" x2="600" y2="295" className="svg-new-track" />
            <line x1="300" y1="320" x2="600" y2="320" className="svg-new-track" />
            <text x="630" y="312" className="svg-new-label">{locale === "de" ? "neue Gleise im Szenario" : "new tracks in scenario"}</text>
          </g>
        )}
        <circle cx="80" cy="225" r="12" className="svg-city svg-city--selected" />
        <text x="42" y="185" className="svg-city-label">Wunstorf</text>
        <circle cx="820" cy="225" r="9" className="svg-city" />
        <text x="750" y="185" className="svg-city-label">Lehrte</text>
        <circle cx="430" cy="75" r="9" className="svg-city" />
        <text x="448" y="80" className="svg-city-label">Celle</text>
        {blocked && (
          <g>
            <rect x="265" y="176" width="28" height="105" fill="url(#network-hatch)" className="svg-capacity-block" />
            <path d="M235 190 L285 240 M285 190 L235 240" className="svg-capacity-cross" />
            <text x="46" y="315" className="svg-failure-label">{locale === "de" ? "Zusatzangebot endet am Kapazitätsengpass" : "Additional service ends at capacity constraint"}</text>
          </g>
        )}
        <defs>
          <pattern id="network-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" className="svg-hatch" />
          </pattern>
        </defs>
      </svg>
      <div className="network-selector" aria-label={ui.selectSegment[locale]}>
        <button type="button" className={selected === "trunk" ? "is-selected" : ""} onClick={() => onSelect("trunk")} aria-pressed={selected === "trunk"}>
          {locale === "de" ? "Korridor Wunstorf–Hannover" : "Wunstorf–Hannover corridor"}
        </button>
        <button type="button" className={selected === "hannover" ? "is-selected" : ""} onClick={() => onSelect("hannover")} aria-pressed={selected === "hannover"}>
          {locale === "de" ? "Hannoveraner Knoten" : "Hannover node"}
        </button>
      </div>
      <p className="visual-caption">{ui.networkDisclaimer[locale]}</p>
    </div>
  );
}
