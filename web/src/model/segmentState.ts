import { ui } from "../content/locales";
import type { Levers, Locale, ScenarioResult, SegmentId } from "./types";

export type SegmentVisualState = "available" | "constrained" | "failed" | "unknown";

export function getSegmentState(id: SegmentId, levers: Levers, result: ScenarioResult): SegmentVisualState {
  if (id === "origin") return levers.feeder ? "available" : "unknown";
  if (id === "feeder") return levers.feeder ? "available" : "unknown";
  if (id === "wunstorf") return "constrained";
  if (id === "transfer") return levers.connections ? "available" : "constrained";
  if (id === "trunk") return result.trunkState === "blocked" ? "failed" : result.trunkState === "expanded" ? "available" : "constrained";
  return result.state === "blocked" ? "failed" : "constrained";
}

export function segmentStateLabel(state: SegmentVisualState, locale: Locale) {
  const key = {
    available: "legendAvailable",
    constrained: "legendConstrained",
    failed: "legendFailed",
    unknown: "legendUnknown",
  } as const;
  return ui[key[state]][locale];
}
