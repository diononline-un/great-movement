# Public-finance baseline, distribution, and governance

Status: research draft for model and design review  
Issue: #13  
Version: 0.1  
Sources accessed: 2026-11-28  
Scope: Germany; transport scenarios; static research note, no UI implementation

## 1. Purpose

The current allocation of public revenue and expenditure is the comparator for a scenario, not a pool of automatically available money. The model must be able to show all of the following at once without contradiction:

- a scenario has a positive household or societal effect;
- it has no public-cash payback within the model horizon;
- part of its expenditure is already present in a baseline budget, while another part is incremental;
- a nominal fall in one budget line reflects a shift to an extra-budgetary vehicle rather than a real service reduction.

Every monetary value below is **documented** from the linked source unless explicitly marked **derived**, **assumption**, or **unknown**. Values retain their original scope and are not silently converted between cash accounting, budget law, and national accounts.

## 2. Normalised definitions

| Field | Required meaning |
|---|---|
| `sourceId` | Stable reference to the source register in this document. |
| `publicationDate` | Date of the publication used, not the budget year. |
| `dataPeriod` | Calendar/budget year or other observation period. |
| `valueStatus` | `documented`, `derived`, `assumption`, or `unknown`. |
| `executionStatus` | `plan`/`soll`, `provisional_actual`/`vorläufiges Ist`, or `final_actual`. |
| `accountingBoundary` | For example federal core budget, financial-statistics general government, KTF, or SVIK. |
| `governmentLevel` | Federal, Länder, municipalities, social insurance, or consolidated general government. |
| `function` | Functional classification, not ministry/department unless explicitly stated. |
| `economicType` | Current expenditure, investment, financial transaction, grant, loan, equity, borrowing, or revenue. |
| `mode` | Rail, local public transport, road, water, air, combined, cross-mode, or not isolable. |
| `budgetHolder` | Institution legally responsible for the appropriation or expenditure. |
| `priceBasis` | Nominal euros of the stated year unless a source says otherwise; no inflation adjustment is implied. |
| `unit` | EUR million or EUR billion as displayed; conversion must be arithmetic only. |
| `overlapGroup` | Identifies nested or transferred amounts that must not be added. |
| `cashReleaseEvidence` | Shows whether a claimed saving is an actually removable appropriation, a forecast, or only a valuation. |

### Mandatory interpretation rules

1. **Revenue ≠ expenditure ≠ financing deficit ≠ net borrowing.** A deficit is not automatically identical to borrowing; coin revenue, reserves, repayment effects, and other financing entries can differ by scope.
2. **Plan ≠ outturn.** Soll 2026 and provisional Ist 2025 may be displayed beside each other but not described as the same kind of observation.
3. **Federal core budget ≠ federal level in financial statistics ≠ general government.** These are different institutional and accounting boundaries.
4. **Functional expenditure ≠ departmental expenditure.** The BMF explicitly warns that its functional overview is not comparable with the ministry-based presentation.
5. **Grant ≠ loan ≠ equity ≠ operator revenue.** They have different repayment, ownership, and risk implications.
6. **Investment ≠ all expenditure on a named asset class.** The applicable budget/statistical classification must be retained.
7. **A transfer is not new societal value.** A fare subsidy, tax, or intergovernmental grant changes who pays; it does not by itself create a resource benefit.
8. **Unknown is not zero.** Missing mode or budget-holder detail makes a subtotal incomplete.

## 3. Versioned baseline ledger

### 3.1 Public general government, financial-statistics boundary, provisional 2025 cash results

Source S1: Destatis press release 117, published 2026-04-07; provisional quarterly cash statistics for core and extra-budgetary accounts.

| Boundary/level | Revenue | Expenditure | Financing balance | Status and caution |
|---|---:|---:|---:|---|
| Public general government | about EUR 2,081bn **[documented]** | about EUR 2,208bn **[documented]** | deficit EUR 127.3bn **[documented]** | Rounded totals; do not reconstruct the precise deficit by subtracting rounded displayed totals. |
| Federal level under this financial-statistics boundary | EUR 572.6bn **[documented]** | EUR 658.0bn **[documented]** | deficit EUR 85.4bn **[documented]** | Not the federal core-budget outturn in S2. |
| Länder | EUR 572.1bn **[documented]** | EUR 580.8bn **[documented]** | deficit EUR 8.7bn **[documented]** | Do not add to other levels as consolidated expenditure. |
| Municipalities | EUR 391.4bn **[documented]** | EUR 423.3bn **[documented]** | deficit EUR 31.9bn **[documented]** | Municipal associations are not separately normalised here. |
| Social insurance | EUR 936.1bn **[documented]** | EUR 937.5bn **[documented]** | deficit EUR 1.3bn **[documented]** | Includes contribution-financed activity and federal transfers; not available transport cash. |

The level rows are not additive to the general-government total because transfers and consolidation must be respected. The table exists to show scale and institutional responsibility, not to create an alternative total.

Destatis notes that about **440 public-transport companies [documented]** have been included as extra-budgetary units since Q2 2023 because of their dependence on public allocations in connection with the Deutschlandticket. This changed the general-government boundary. Destatis states that year-on-year comparisons are again unrestricted for the 2025 reporting year, but this does not make older unadjusted time series comparable.

Destatis also distinguishes these cash-based results from the ESVG 2010 government balance used for the European fiscal rules. No conversion between them is attempted.

### 3.2 Federal core budget, provisional 2025 outturn

Source S2: BMF January 2026 report, provisional 2025 federal core-budget outturn.

| Measure | Provisional Ist 2025 | Status |
|---|---:|---|
| Expenditure | EUR 493.278bn **[documented]** | Federal core budget; BMF expenditure definition and exclusions apply. |
| Revenue | EUR 427.923bn **[documented]** | Excludes credit-market borrowing and other specified financing items. |
| Financing deficit | EUR 65.355bn **[documented]** | Revenue less expenditure under the stated budget boundary. |
| Net borrowing | EUR 66.893bn **[documented]** | Not identical to the financing deficit. |
| Investment expenditure | EUR 55.424bn **[documented]** | BMF economic classification; not total rail investment. |

The difference between deficit and net borrowing is not an error to be “fixed”; it is a reason to preserve the source rows and their definitions.

For context on instrument type, S2 also reports **EUR 8.3bn [documented]** of equity increase for DB AG and a **EUR 3.0bn [documented]** loan to DB AG in 2025. These must not be merged into an undifferentiated “rail grant” total.

### 3.3 Federal core budget, 2026 plan

Source S3: BMF February 2026 Soll report; the 2026 budget law was promulgated on 2025-12-22.

| Measure | Soll 2026 | Status |
|---|---:|---|
| Expenditure | EUR 524.540bn **[documented]** | Plan, not actual expenditure. |
| Revenue | EUR 426.431bn **[documented]** | Plan, excluding specified financing items. |
| Financing deficit | EUR 98.110bn **[documented]** | Plan. |
| Net borrowing | EUR 97.965bn **[documented]** | Plan; distinct from the deficit. |
| Investment expenditure | EUR 58.354bn **[documented]** | Core-budget economic classification. |

### 3.4 Transport functions and extra-budgetary vehicles

All values in this subsection are **[documented]** from S3 unless marked otherwise.

| Item | Period/status | Value | Scope and overlap rule |
|---|---|---:|---|
| Federal core-budget function “transport and communications” | Ist 2025, provisional | EUR 30.871bn | Functional, not departmental, classification. |
| Same function | Soll 2026 | EUR 21.403bn | Compare with Ist 2025 only with the SVIK shift visible. |
| Subfunction “railways and public passenger transport” | Ist 2025, provisional | EUR 15.109bn | Does not include all relevant SVIK transport expenditure. |
| Same subfunction | Soll 2026 | EUR 5.477bn | The nominal EUR 9.632bn decrease **[derived from the two source values]** is not evidence of an equal real service cut. |
| SVIK expenditure excluding its annual KTF allocation | Soll 2026 | EUR 48.1bn | Separate vehicle; do not add the excluded EUR 10bn KTF transfer again. |
| SVIK federal pillar | Soll 2026 | EUR 39.7bn | Subset of SVIK, not an additional amount. |
| SVIK federal-pillar transport | Soll 2026 | EUR 22.0bn | Subset of the federal pillar; separate from the core-budget function. |
| SVIK grants to DB InfraGO | Soll 2026 | EUR 18.8bn | Subset of SVIK transport. |
| Of which rail preservation | Soll 2026 | EUR 16.3bn | Component of EUR 18.8bn. |
| Of which federal-rail digitalisation | Soll 2026 | EUR 2.5bn | Component of EUR 18.8bn. |
| SVIK grants to Autobahn GmbH for existing bridges/tunnels | Soll 2026 | EUR 3.25bn | Road, not rail; component of SVIK transport. |
| Regionalisation funds for public passenger transport | Soll 2026 | EUR 13.4bn | Includes the Deutschlandticket amount; budget/overlap with other rows requires title-level extraction before addition. |
| Of which Deutschlandticket | Soll 2026 | EUR 1.5bn | Nested in EUR 13.4bn; never add both. |
| GVFG financial assistance | Soll 2026 | EUR 2.0bn | Investment support to Länder/municipalities; recipient expenditure may appear at another level. |

The BMF presentation shows why a core-budget time series alone is misleading: substantial rail-preservation and digitalisation funds appear in SVIK in 2026. The model must link the core and SVIK views as separate panels, not sum every displayed transport number into a purported “available transport budget”.

For 2025, S2 reports combined investment of **EUR 86.8bn [documented]** across the federal core budget, KTF, and SVIK under the presentation used there. For 2026, S3 reports **EUR 128.7bn [documented]** for core-budget/KTF investment plus SVIK expenditure excluding the annual KTF allocation. These combined indicators have their own definitions and are not transport-specific.

## 4. Baseline visualisation contract

This is a content and semantics contract for later design, not UI code.

### View 1 — Accounting boundaries before amounts

Show four explicitly separated scopes:

1. General government, financial statistics, provisional 2025 cash results.
2. Federal level within that financial-statistics boundary.
3. Federal core budget, provisional 2025 outturn.
4. Federal core budget, 2026 plan.

Each card or chart must display source, period, Soll/Ist, unit, and accounting boundary before interaction. Do not put all four into one stacked bar.

### View 2 — Transport comparator as linked but separate panels

- Panel A: federal core-budget functions for 2025 Ist and 2026 Soll.
- Panel B: SVIK 2026, with federal pillar → transport → DB InfraGO/Autobahn components.
- Panel C: Regionalisation and GVFG support, with nesting and recipient-level warnings.

A connector may say “related funding architecture”; it must not imply arithmetic addition. Selecting an amount reveals its overlap group and the reason it cannot be added to another selected amount.

### View 3 — Scenario beside baseline, never merged into it

For each scenario year show:

- Baseline expenditure in the same functional and institutional scope.
- Incremental scenario expenditure.
- Demonstrated cash-releasing baseline expenditure removed.
- New recurring public receipts.
- Financing cost.
- Remaining financing gap.

Household and societal results are separate panels with their own units and valuation methods. A combined summary may link to them but must expose every component.

## 5. Scenario comparison and payback rules

### 5.1 Counterfactual first

For budget holder `b`, function `f`, year `t`:

`incremental operating outlay(b,f,t) = scenario operating outlay − counterfactual operating outlay`

`demonstrated cash release(b,f,t) = counterfactual appropriation actually removable − any replacement cost required to deliver the same statutory/service obligation`

No saving is booked merely because a service is described as “inefficient”. The model needs a service-change mechanism, responsible budget holder, appropriation/title or account, timing, and any transition cost.

### 5.2 Public annual financing gap

For the selected public scope:

`annual financing gap(t) = incremental operating outlay(t) + annual financing cost(t) + other incremental public cash outlay(t) − new recurring public cash receipts(t) − demonstrated cash release(t)`

One-off investment is shown in the year paid and in cumulative cash flow; it is not inserted into every operating year. Debt principal, interest, equity, loans, and grants retain separate labels.

### 5.3 Public-cash payback

`cumulative public net cash flow(T) = Σ[t=0..T] (public receipts(t) + demonstrated cash release(t) − public operating outlay(t) − financing cost(t)) − one-off public investment(0)`

A discount rate, if applied, is an explicit assumption and produces a second, labelled result rather than overwriting the undiscounted series.

Result states:

- `reached`: cumulative public net cash flow becomes non-negative in a stated year.
- `not_reached`: the series remains negative through the model horizon.
- `not_applicable`: for example a recurring service scenario with no investment-payback claim.
- `incomplete`: investment, receipts, savings, timing, or another required input is unknown.

Household savings, time values, avoided emissions, accident costs, and agglomeration effects are excluded from this public-cash formula.

### 5.4 Household ledger

Report by household/user group, not only as an average:

- fares and other user charges;
- vehicle ownership and operating expenditure where a real reduction is modelled;
- travel and waiting time, with valuation shown separately from cash;
- reliability and accessibility;
- induced expenditure or new burdens;
- winners, non-beneficiaries, and groups facing service removal.

A household saving can be a public cost or an operator’s lost revenue. The same euro is not counted as societal value merely because it changes hands.

### 5.5 Societal ledger

For each effect record physical quantity first, then valuation:

- passenger/vehicle/train kilometres and empty running;
- emissions and local pollution;
- accidents;
- time and reliability distributions;
- accessibility and participation;
- land, noise, construction, and biodiversity;
- freight logistics and agglomeration effects.

Monetisation source, price year, discounting, uncertainty, and distribution are required. A societal benefit may coexist with `no public cash payback`.

### 5.6 Worked semantics example — intentionally without a fabricated total

If an on-demand scenario uses the sprinti planning benchmark, its **EUR 24m/year gross public cost [documented for the 2024 regional planning scope]** and **EUR 5.5m/year identified removed-service expenditure [documented for the same source]** may be shown. The residual **EUR 18.5m/year [derived]** is not a national or Wunstorf net cost. Fare revenue, additional trunk capacity, financing, household effects, and emissions remain separate or unknown. Public payback is `incomplete` until those inputs and the scenario counterfactual are supplied.

Source for this example: Region Hannover 2024, S4.

## 6. Distribution, ownership, and control

The public UI should ask neutral, inspectable questions rather than use a dictator-versus-capitalists narrative:

- Who pays, through taxes, contributions, fares, debt, or reduced other services?
- Who receives access, time, income, assets, contracts, or risk protection?
- Who loses revenue, property, bargaining power, or decision rights?
- Which compensation is legally or politically proposed, and is it a public cash cost?
- Which public powers are created, and how are they audited, appealed, and reversed?

### 6.1 Provision models to compare

| Model | Public cash and risk | Distribution/transition questions | Required controls |
|---|---|---|---|
| Public authority contracts a private operator | Authority funds service; operator earns contract revenue; operating and demand risk depend on contract. | Procurement access, wages, incumbent contracts, service coverage, profit and penalties. | Open tender/award data, service KPIs, audited costs, data portability, exit/step-in rights, contract duration. |
| Public operator | Public body bears operating and investment risk and retains operational control. | Workforce transition, political allocation, cross-subsidy, regional access. | Independent budget audit, published service mandate, passenger representation, procurement controls, performance reporting. |
| Municipal/regional cooperative or shared service | Members pool dispatch, fleet, or infrastructure; risk allocation is set by statutes. | Small versus large members, rural versus urban contributions, voting power. | Transparent cost allocation, weighted/constitutional voting disclosure, withdrawal rules, open accounts. |
| Regulated private concession | Private operator provides service under public rights and obligations. | Fare/revenue rights, asset ownership at end, stranded assets, compensation. | Regulatory accounting, service obligations, asset register, appeal mechanism, non-discriminatory access. |
| Infrastructure separated from operations | Infrastructure body controls paths; multiple operators use the asset. | Access prices, cross-subsidy, regional versus long-distance/freight priority. | Independent path allocation, published capacity criteria, conflict-of-interest controls, investment and maintenance audit. |

### 6.2 Compensation and stranded rights

Any acquisition, franchise change, or service replacement must distinguish:

- book value, market value, replacement value, and negotiated compensation;
- one-off compensation and annual contract payments;
- employee transfer, retraining, pension, and redundancy costs;
- existing debt and guarantees;
- data/software portability and intellectual-property rights;
- accessibility and universal-service obligations.

Amounts not supported by a specific asset, contract, or legal assessment remain **unknown**. No blanket nationalisation compensation coefficient is assumed.

### 6.3 Checks on public power

Minimum governance dataset:

- named accountable body and budget holder;
- published service mandate and measurable access standard;
- open source and calculation ledger;
- independent financial and operational audit;
- passenger, workforce, municipal, and freight-user representation where affected;
- procurement and conflict-of-interest disclosure;
- complaint, appeal, and judicial-review route;
- privacy and algorithmic-dispatch oversight;
- emergency/step-in powers with time limits;
- periodic renewal or sunset review of extraordinary powers.

## 7. Explicit unknowns and non-conversions

1. Total current German transport expenditure across all levels and vehicles is **unknown** in a consolidated, mode-specific, double-counting-free form in this note.
2. The share of Regionalisation/GVFG/SVIK/core-budget rows that overlaps at title and recipient level requires detailed extraction before addition.
3. Current operating expenditure of the roughly 440 included public-transport companies is not isolated here; the count does not provide a cost total.
4. Societal transport-cost estimates are not available public budgets and are not converted into cash savings.
5. Additional tax receipts from growth or employment are **unknown** until a causal macroeconomic model and fiscal-incidence assumption are supplied.
6. Avoided road expenditure from mode shift is **unknown** until actual traffic reduction, network maintainability, and budget flexibility are demonstrated.
7. Operator fare revenue and public subsidy must not be netted across different institutional scopes without identifying the transfer.
8. Federal debt financing is not treated as free money or as an annual revenue source.
9. No final 2025 outturn is inferred from provisional figures.
10. No 2026 actual expenditure is inferred from the 2026 plan.

## 8. Model acceptance tests

1. Adding Bund, Länder, municipalities, and social-insurance rows to reproduce the general-government total is rejected.
2. Adding SVIK federal pillar to total SVIK as if they were siblings is rejected.
3. Adding the EUR 1.5bn Deutschlandticket component to the EUR 13.4bn Regionalisation total is rejected.
4. Treating the 2025-to-2026 fall in the core rail/public-transport function as an equal real service cut is rejected.
5. Treating the financing deficit as automatically identical to net borrowing is rejected.
6. Combining one-off investment with annual operation in an unlabelled sum is rejected.
7. Using household time savings or avoided accident costs to make public-cash payback positive is rejected.
8. A scenario with missing fare revenue, counterfactual savings, or financing cost returns `incomplete`, not zero.
9. A scenario can display positive household/societal effects and `not_reached` public-cash payback simultaneously.
10. Every chart tooltip/evidence panel exposes source, publication date, data period, Soll/Ist, scope, unit, and overlap group.

## 9. Source register

All sources accessed 2026-11-28.

- **S1 — Statistisches Bundesamt (Destatis)**, “Öffentliches Finanzierungsdefizit im Jahr 2025 bei 127,3 Milliarden Euro”, Pressemitteilung Nr. 117, published 2026-04-07; provisional 2025 cash-based financial statistics. https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/04/PD26_117_711.html
- **S2 — Bundesministerium der Finanzen**, “Vorläufiger Abschluss von Bundeshaushalt, KTF und SVIK 2025”, Monatsbericht Januar 2026; provisional 2025 outturn. https://www.bundesfinanzministerium.de/Monatsberichte/Ausgabe/2026/01/Inhalte/Kapitel-2-Analysen/2-1-abschluss-bundeshaushalt-ktf-svik-2025.html
- **S3 — Bundesministerium der Finanzen**, “Sollbericht 2026: Bundeshaushalt, KTF und SVIK”, Monatsbericht Februar 2026; 2026 plan with provisional 2025 comparators. https://www.bundesfinanzministerium.de/Monatsberichte/Ausgabe/2026/02/Inhalte/Kapitel-2-Analysen/2-3-sollbericht-2026.html
- **S4 — Region Hannover**, “Region Hannover plant Verlängerung des sprinti bis Ende 2027”, published 2024-04-23; 2024 planning values for 2025–2027. https://www.hannover.de/Leben-in-der-Region-Hannover/Mobilit%C3%A4t/Bus-Bahn/Aktuelle-Meldungen-aus-dem-Bereich-%C3%96PNV/Region-Hannover-plant-Verl%C3%A4ngerung-des-%E2%80%9Esprinti%E2%80%9C-bis-Ende-2027
- **S5 — Bundeshaushalt digital**, interactive source retained for later title-level extraction; no figure in this note is taken from it. https://www.bundeshaushalt.de/DE/Bundeshaushalt-digital/bundeshaushalt-digital.html

## 10. Next research increment

1. Extract title-level 2025/2026 rail, local-transport, and road rows from Bundeshaushalt digital and the SVIK/KTF plans; assign overlap groups before any total.
2. Obtain Region Hannover’s actual sprinti budget/outturn, fare treatment, and Wunstorf allocation rather than treating the 2024 plan as an outturn.
3. Add Länder and municipal comparator scopes only after their transfers are identified.
4. Link each transport pathway to the responsible budget holder and classify investment, operation, grant, equity, and loan flows.
5. Keep distribution and governance fields mandatory for every provision/ownership scenario.
