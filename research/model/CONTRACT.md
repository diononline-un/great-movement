# Lifecycle model contract

Status: proposal for #7. No production implementation is included.

## Purpose

Define the smallest shared representation for transport scenarios that can later be reused by food and housing. The model must make calculations inspectable without pretending that every benefit is cash or that every pathway is equally mature.

## Non-negotiable rules

1. A quantity always has a unit. Money also has a currency and price year.
2. One-off stocks and annual flows are different types and cannot be added directly.
3. Public cash, household effects, and societal effects are separate ledgers.
4. Societal value is not a public receipt. Household savings are not automatically public savings.
5. Every value is documented, derived, an assumption, or explicitly unknown.
6. Unknown is not zero. A result depending on an unknown input is incomplete, not a precise total.
7. Technical maturity is proven, pilot, research, or speculative. Maturity does not change arithmetic, but it must remain visible beside results.
8. Scenario-specific calculations are named functions. Do not build a general-purpose formula language.

## Minimal data model

```ts
type EvidenceStatus = "documented" | "derived" | "assumption";
type Maturity = "proven" | "pilot" | "research" | "speculative";
type Ledger = "public" | "households" | "society";
type CostKind =
  | "one_off_investment"
  | "annual_operating_cost"
  | "annual_financing_cost"
  | "annual_cash_receipt"
  | "annual_avoided_cash_cost"
  | "annual_household_effect"
  | "annual_societal_effect";
type Unit = "EUR" | "EUR_per_year" | "trip" | "passenger_km" | "vehicle_km"
  | "minute" | "tonne_CO2e" | "km" | "vehicle" | "place" | "person";

type Quantity =
  | { kind: "exact"; value: number; unit: Unit }
  | { kind: "range"; low: number; high: number; unit: Unit }
  | { kind: "unknown"; unit: Unit; reasonKey: string };

type Evidence = {
  status: EvidenceStatus;
  sourceIds: string[];
  formulaId?: string;
  assumptionIds: string[];
  dataYear?: number;
  priceYear?: number;
  noteKey?: string;
};

type CostItem = {
  id: string;
  measureId: string;
  kind: CostKind;
  ledger: Ledger;
  quantity: Quantity;
  evidence: Evidence;
  startConditionIds: string[];
};

type Measure = {
  id: string;
  sectorId: string;
  titleKey: string;
  maturity: Maturity;
  prerequisiteIds: string[];
  counterargumentKey: string;
  costItemIds: string[];
  effectIds: string[];
};

type Scenario = {
  id: string;
  sectorId: string;
  measureIds: string[];
  assumptionValues: Record<string, number>;
  regionId: "DE" | "DE-HAN-WUN";
};
```

The UI owns translations and formatting. Model records contain stable translation keys, not display copy. `Intl.NumberFormat` handles locale-specific output.

## Time and timing

Use explicit annual series for calculations over time. Do not encode a one-off investment as an annual cost or add it to an annual total without a stated capital-recovery convention.

```ts
type AnnualEntry = {
  offsetYear: number; // relative to scenario start, not a promised calendar year
  ledger: Ledger;
  kind: CostKind;
  amountEUR: number | { low: number; high: number };
  evidence: Evidence;
};

type Phase = {
  id: string;
  titleKey: string;
  entryConditionIds: string[];
  offsetRange?: { earliest: number; latest: number };
};
```

Calendar years may be shown only when a source or an explicit scenario assumption supports them. Otherwise show relative periods and entry conditions. Measures can proceed in parallel; dependencies must not impose an artificial universal sequence.

## Three ledgers

### Public ledger

Includes investment grants, operating expenditure, financing expenditure, fares and other receipts, and specifically identified avoided public cash expenditure. A citation or calculation must identify the budget holder and why the avoided cost is actually cash-releasing.

### Household ledger

Includes fares, vehicle ownership/use effects, time effects only when explicitly monetised, and other household-level changes. Transfers between households and government appear on both ledgers with opposite signs, not as new net social value.

### Society ledger

Includes explicitly valued time, health, accident, emissions, land, and other external effects. Each valuation requires its own source or declared assumption, price year, and unit. Avoid double counting a component already present in another effect.

A combined view may add annual flows across ledgers only after labelling the result as a chosen social appraisal perspective. It must remain expandable into its three components. It must never be labelled “public financing”.

## Payback and amortisation

Return separate outputs:

```ts
type PaybackResult =
  | { kind: "reached"; offsetYear: number; discounted: boolean }
  | { kind: "not_reached"; withinHorizon: number }
  | { kind: "not_applicable"; reasonKey: string }
  | { kind: "incomplete"; missingInputIds: string[] };

type AppraisalResult = {
  publicCashPayback: PaybackResult;
  householdNetPresentValue?: Quantity;
  societalNetPresentValue?: Quantity;
  combinedSocialPayback?: PaybackResult;
};
```

- Public cash payback uses only the public ledger.
- Household and societal outcomes are not silently inserted into public payback.
- “No financial payback” is a valid result, not an error.
- Discount rate, appraisal horizon, residual value, inflation treatment, and nominal/real basis are explicit scenario assumptions.
- Do not call annual operating subsidies “amortised” unless a defined cumulative flow actually offsets them.

## Scenario calculations

Each measure family exports a small named calculation function with typed inputs and outputs. Examples: `calculateShuttleScenario`, `calculateTimetableScenario`, `calculateLineUpgradeScenario`. Shared helpers are limited to units, series, discounting, and evidence propagation.

A scenario result includes:

- the selected measures and assumption values;
- annual entries by ledger;
- one-off investments by timing;
- completeness and validation messages;
- source and formula references used by every result;
- sensitivity ranges where inputs are ranges.

No global total is shown when incompatible units or incomplete prerequisites remain.

## Python parity fixtures

The existing Python model remains a reference implementation until a reviewed change says otherwise. Export compact JSON fixtures containing inputs and expected outputs for:

1. Shuttle A: 24 h/day, 3 paid positions.
2. Shuttle B: 24 h/day, 2 paid positions.
3. Shuttle C: 06–23, 2 paid positions.
4. Shuttle D: 06–23, 1 paid position.
5. National scaling at 5,000 places.
6. Zero places, zero speed only where physically valid, missing inputs, and invalid negative inputs.
7. One discounting and one no-payback case.

TypeScript tests compare exact inputs and documented rounding tolerances. A failing parity test blocks the release; it is not resolved by rounding away the difference.

## Existing baseline discrepancies to resolve

These are findings about the current reference code, not silently corrected source facts:

- The script prints the vehicle energy share as `0.45 × 0.04 / 0.45 = 4%`. If the intended energy cost is €0.04/km and total vehicle cost is €0.45/km, the corresponding share is `0.04 / 0.45 = 8.89%`. The dossier rounds this to 9%. Confirm intent and add a fixture before changing code.
- The current “Spalte A” total adds annual shuttle operating cost, one-off station investment, and an assumed line investment, then compares the sum with an annual federal budget. Replace this presentation with separate one-off and annual totals.
- The 5,000-place and 25-million-person inputs remain assumptions. National results must expose that dependency.
- Dispatch centres, fleet acquisition, peak-demand capacity, and other omitted items must remain explicit completeness gaps rather than zero-cost entries.

## Validation and failure behaviour

- Reject negative counts, invalid ranges, non-finite numbers, and incompatible units at input boundaries.
- Preserve user input when validation fails and show a recovery action.
- Propagate missing evidence and unknown inputs into a visible completeness state.
- Never display `NaN`, `Infinity`, an empty chart, or zero as a substitute for missing data.
- Round only for display; calculations retain full precision.

## Extension rule

A new sector supplies its own measures, assumptions, named calculations, evidence, and translations. It reuses the quantity, evidence, ledger, timing, and result types. No transport-specific concept may be required by food or housing merely to satisfy the contract.
