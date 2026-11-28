import { segments } from "../content/segments";
import { ui } from "../content/locales";
import { getSegmentState, segmentStateLabel } from "../model/segmentState";
import type { Levers, Locale, ScenarioResult, SegmentId } from "../model/types";

const positions = [
  { id: "origin", x: 70, y: 270 },
  { id: "feeder", x: 210, y: 155 },
  { id: "wunstorf", x: 350, y: 270 },
  { id: "transfer", x: 500, y: 155 },
  { id: "trunk", x: 650, y: 270 },
  { id: "hannover", x: 820, y: 155 },
] as const;

const paths = [
  "M70 270 C120 270 160 155 210 155",
  "M210 155 C260 155 300 270 350 270",
  "M350 270 C400 270 450 155 500 155",
  "M500 155 C550 155 600 270 650 270",
  "M650 270 C710 270 760 155 820 155",
];

type JourneyVisualProps = {
  locale: Locale;
  levers: Levers;
  result: ScenarioResult;
  selected: SegmentId;
  onSelect: (id: SegmentId) => void;
};

export function JourneyVisual({ locale, levers, result, selected, onSelect }: JourneyVisualProps) {
  const states = positions.map(({ id }) => getSegmentState(id, levers, result));
  const pathStates = [states[1], states[1], states[3], states[4], states[4]];

  return (
    <>
      <div className="journey-visual">
        <svg viewBox="0 0 900 420" aria-hidden="true">
          <defs>
            <pattern id="blocked-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" className="svg-hatch" />
            </pattern>
          </defs>
          <path className="svg-contour" d="M0 92 C180 20 310 120 460 58 C620 -10 770 80 900 26" />
          <path className="svg-contour svg-contour--second" d="M0 365 C170 310 275 405 430 350 C610 288 730 390 900 328" />
          <path className="svg-reference-path" d="M70 270 C120 270 160 155 210 155 C260 155 300 270 350 270 C400 270 450 155 500 155 C550 155 600 270 650 270 C710 270 760 155 820 155" />
          {paths.map((path, index) => (
            <path
              key={path}
              d={path}
              className={`svg-scenario-path svg-scenario-path--${pathStates[index]} ${selected === positions[index + 1].id ? "is-selected" : ""}`}
            />
          ))}
          {result.state === "blocked" && (
            <g className="svg-blocked-marker" transform="translate(650 270)">
              <circle r="27" />
              <path d="M-10 -10 L10 10 M10 -10 L-10 10" />
            </g>
          )}
          <text x="54" y="392" className="svg-overline">WUNSTORF</text>
          <text x="724" y="392" className="svg-overline">HANNOVER</text>
          <text x="398" y="75" className="svg-annotation">{locale === "de" ? "UMSTEIGEN" : "TRANSFER"}</text>
          <text x="665" y="75" className="svg-annotation">{locale === "de" ? "HAUPTLAUF" : "TRUNK"}</text>
        </svg>
        <div className="journey-node-layer">
          {positions.map((position, index) => {
            const segment = segments[index];
            const state = states[index];
            return (
              <button
                key={position.id}
                type="button"
                className={`journey-node journey-node--${state} ${selected === position.id ? "is-selected" : ""}`}
                style={{ left: `${(position.x / 900) * 100}%`, top: `${(position.y / 420) * 100}%` }}
                onClick={() => onSelect(position.id)}
                aria-pressed={selected === position.id}
                aria-label={`${segment.title[locale]}: ${segmentStateLabel(state, locale)}`}
              >
                <span className="journey-node__dot" />
                <span className="journey-node__label">{segment.short[locale]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ol className="journey-mobile" aria-label={ui.textAlternative[locale]}>
        {segments.map((segment) => {
          const state = getSegmentState(segment.id, levers, result);
          return (
            <li key={segment.id} className={`journey-mobile__item journey-mobile__item--${state}`}>
              <button
                type="button"
                className={selected === segment.id ? "is-selected" : ""}
                onClick={() => onSelect(segment.id)}
                aria-pressed={selected === segment.id}
              >
                <span className="journey-mobile__marker" aria-hidden="true" />
                <span>
                  <strong>{segment.short[locale]}</strong>
                  <small>{segmentStateLabel(state, locale)}</small>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </>
  );
}
