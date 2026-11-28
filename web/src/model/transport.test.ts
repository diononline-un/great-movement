import { describe, expect, it } from "vitest";
import fixture from "./fixtures/reference.json";
import {
  calculateMinimumCoverageFte,
  calculateSprintiRegionalReference,
  defaultLevers,
  emptyLevers,
  evaluateWunstorfScenario,
} from "./transport";

describe("Wunstorf scenario dependencies", () => {
  it("blocks additional trains while the node is not expanded", () => {
    const result = evaluateWunstorfScenario({ ...defaultLevers, nodeUpgrade: false });
    expect(result.state).toBe("blocked");
    expect(result.trunkState).toBe("blocked");
  });

  it("does not present digital or feeder improvements as sufficient trunk capacity", () => {
    const result = evaluateWunstorfScenario({ ...emptyLevers, feeder: true, connections: true, extraService: true });
    expect(result.state).toBe("blocked");
  });

  it("connects the model only when feeder, connections and required capacity exist", () => {
    const result = evaluateWunstorfScenario({ feeder: true, connections: true, extraService: true, nodeUpgrade: true });
    expect(result.state).toBe("connected");
    expect(result.trunkState).toBe("expanded");
  });

  it("keeps a feeder-only scenario partial", () => {
    expect(evaluateWunstorfScenario({ ...emptyLevers, feeder: true }).state).toBe("partial");
  });

  it("returns incomplete rather than a zero or invented payback year", () => {
    const result = evaluateWunstorfScenario(emptyLevers);
    expect(result.state).toBe("baseline");
    expect(result.payback.kind).toBe("incomplete");
    expect(result.payback.kind === "incomplete" && result.payback.missingInputIds).toContain("wunstorf-operating-cost");
  });
});

describe("shared Python/TypeScript sprinti reference fixture", () => {
  it("recomputes every expected value within the documented tolerance", () => {
    const { expected, ...input } = fixture.sprintiRegionalReference;
    const actual = calculateSprintiRegionalReference(input);

    for (const [key, value] of Object.entries(expected)) {
      expect(actual[key as keyof typeof actual], key).toBeCloseTo(value, 10);
    }
  });

  it("rejects three paid annual positions as a validated 24/7 staffing plan", () => {
    const fte = calculateMinimumCoverageFte(
      fixture.minimumCoverageCheck.coverageHoursPerYear,
      fixture.minimumCoverageCheck.paidHoursPerWeekAssumption,
      fixture.minimumCoverageCheck.weeksPerYear,
    );
    expect(fte).toBeCloseTo(fixture.minimumCoverageCheck.expectedFteBeforeAbsences, 10);
    expect(fte).toBeGreaterThan(3);
  });
});
