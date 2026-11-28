export type Locale = "de" | "en";
export type LocalizedText = Record<Locale, string>;
export type EvidenceStatus = "documented" | "derived" | "assumption";
export type Maturity = "proven" | "pilot" | "research" | "speculative";
export type Ledger = "public" | "households" | "society";
export type Quantity =
  | { kind: "exact"; value: number; unit: string }
  | { kind: "range"; low: number; high: number; unit: string }
  | { kind: "unknown"; unit: string; reasonKey: string };

export type PaybackResult =
  | { kind: "reached"; offsetYear: number; discounted: boolean }
  | { kind: "not_reached"; withinHorizon: number }
  | { kind: "not_applicable"; reasonKey: string }
  | { kind: "incomplete"; missingInputIds: string[] };

export type Levers = {
  feeder: boolean;
  connections: boolean;
  extraService: boolean;
  nodeUpgrade: boolean;
};

export type SegmentId =
  | "origin"
  | "feeder"
  | "wunstorf"
  | "transfer"
  | "trunk"
  | "hannover";

export type ViewId = "journey" | "time" | "network";
export type ScaleId = "region" | "germany";

export type ScenarioResult = {
  state: "baseline" | "partial" | "blocked" | "connected";
  trunkState: "existing" | "blocked" | "expanded";
  missingInputIds: string[];
  payback: PaybackResult;
};
