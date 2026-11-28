import type { Levers, ScenarioResult } from "./types";

export const defaultLevers: Levers = {
  feeder: true,
  connections: true,
  extraService: true,
  nodeUpgrade: false,
};

export const emptyLevers: Levers = {
  feeder: false,
  connections: false,
  extraService: false,
  nodeUpgrade: false,
};

export function evaluateWunstorfScenario(levers: Levers): ScenarioResult {
  const blocked = levers.extraService && !levers.nodeUpgrade;
  const anyLever = Object.values(levers).some(Boolean);
  const connected = levers.feeder && levers.connections && !blocked;

  return {
    state: blocked
      ? "blocked"
      : connected
        ? "connected"
        : anyLever
          ? "partial"
          : "baseline",
    trunkState: blocked
      ? "blocked"
      : levers.extraService && levers.nodeUpgrade
        ? "expanded"
        : "existing",
    missingInputIds: [
      "wunstorf-operating-cost",
      "wunstorf-fare-receipts",
      "node-investment-cost",
      "scenario-demand",
    ],
    payback: {
      kind: "incomplete",
      missingInputIds: [
        "wunstorf-operating-cost",
        "wunstorf-fare-receipts",
        "node-investment-cost",
      ],
    },
  };
}

export function calculateSprintiRegionalReference(input: {
  grossAnnualEur: number;
  identifiedAnnualSavingsEur: number;
  fleetVehicles: number;
  serviceAreaResidents: number;
  march2024Trips: number;
}) {
  const residualAnnualEur = input.grossAnnualEur - input.identifiedAnnualSavingsEur;
  const annualisedTripsAssumingEqualMonths = input.march2024Trips * 12;

  return {
    residualAnnualEur,
    grossPerFleetVehicleEur: input.grossAnnualEur / input.fleetVehicles,
    savingsPerFleetVehicleEur: input.identifiedAnnualSavingsEur / input.fleetVehicles,
    grossPerResidentEur: input.grossAnnualEur / input.serviceAreaResidents,
    savingsPerResidentEur: input.identifiedAnnualSavingsEur / input.serviceAreaResidents,
    residualPerResidentEur: residualAnnualEur / input.serviceAreaResidents,
    annualisedTripsAssumingEqualMonths,
    grossPerAnnualisedTripEur: input.grossAnnualEur / annualisedTripsAssumingEqualMonths,
    residualPerAnnualisedTripEur: residualAnnualEur / annualisedTripsAssumingEqualMonths,
  };
}

export function calculateMinimumCoverageFte(
  coverageHoursPerYear: number,
  paidHoursPerWeekAssumption: number,
  weeksPerYear: number,
) {
  return coverageHoursPerYear / (paidHoursPerWeekAssumption * weeksPerYear);
}
