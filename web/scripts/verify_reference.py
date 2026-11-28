#!/usr/bin/env python3
"""Recompute the shared transport fixtures using only the Python standard library."""
import json
import math
from pathlib import Path

fixture_path = Path(__file__).parents[1] / "src/model/fixtures/reference.json"
data = json.loads(fixture_path.read_text(encoding="utf-8"))

s = data["sprintiRegionalReference"]
residual = s["grossAnnualEur"] - s["identifiedAnnualSavingsEur"]
annualised_trips = s["march2024Trips"] * 12
actual = {
    "residualAnnualEur": residual,
    "grossPerFleetVehicleEur": s["grossAnnualEur"] / s["fleetVehicles"],
    "savingsPerFleetVehicleEur": s["identifiedAnnualSavingsEur"] / s["fleetVehicles"],
    "grossPerResidentEur": s["grossAnnualEur"] / s["serviceAreaResidents"],
    "savingsPerResidentEur": s["identifiedAnnualSavingsEur"] / s["serviceAreaResidents"],
    "residualPerResidentEur": residual / s["serviceAreaResidents"],
    "annualisedTripsAssumingEqualMonths": annualised_trips,
    "grossPerAnnualisedTripEur": s["grossAnnualEur"] / annualised_trips,
    "residualPerAnnualisedTripEur": residual / annualised_trips,
}

c = data["minimumCoverageCheck"]
coverage_actual = c["coverageHoursPerYear"] / (c["paidHoursPerWeekAssumption"] * c["weeksPerYear"])

for key, expected in s["expected"].items():
    assert math.isclose(actual[key], expected, rel_tol=1e-12, abs_tol=1e-9), key
assert math.isclose(coverage_actual, c["expectedFteBeforeAbsences"], rel_tol=1e-12)
print("Python reference fixtures: OK (relative tolerance 1e-12)")
