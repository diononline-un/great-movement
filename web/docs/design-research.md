# Design research — transport scenario explorer

Status: initial evidence base for #8. Accessed 2026-11-28. This record does not approve a palette, typeface, layout, or production implementation.

## Product and use scene

Great Movement is a thought experiment, not a political campaign or an official transport service. The first release helps people without specialist knowledge compare transport pathways, inspect projected costs and effects over time, and understand where a model is uncertain or contradictory.

Primary surfaces:

- **Read:** orientation, sector explanation, counterarguments, and source trails.
- **Operate:** pathway selection, scenario presets, assumption controls, ledger comparison, and language switching.

The main risk is false confidence: an attractive chart can make a weak assumption look like an established fact. Content truth and inspectability therefore outrank visual drama.

## Subject-specific material

From the project dossiers and confirmed product decisions (`diononline-un/great-movement`):

- Working timetable and coordinated node arrivals
- Schematic network and branch lines
- Door-to-door journey segments and transfers
- Dispatch record for demand-responsive transport
- Stopping distance and operating constraints
- Public accounts ledger and price-year annotations
- Formula, unit, source, and evidence status
- Maturity labels for proven, pilot, research, and speculative systems

Generic material excluded as a source of identity: “sustainability”, “innovation”, “smart mobility”, generic city skylines, stock trains, glowing networks, and campaign imagery.

## References and consequences

| Finding | Source | Why it fits or does not fit | For us |
|---|---|---|---|
| DB UX separates foundations and components, supports multiple frameworks, and explicitly treats semantic HTML, ARIA, states, and accessibility as core concerns. | [DB UX Core Web](https://github.com/db-ux/design-system) / [current monorepo](https://github.com/db-ux-design-system/core-web) | Fits the need for consistent controls and states. This is not a DB product, so DB branding, protected assets, and the DB theme do not fit. | Reuse the discipline of semantic controls, explicit states, and measurable tokens; do not imitate DB branding or adopt its component library merely for appearance. |
| Deutschlandtakt describes service goals first and derives infrastructure needs from the intended timetable. It also describes implementation in stages while recognising capacity constraints. | [DB BauInfoPortal — Deutschlandtakt](https://bauprojekte.deutschebahn.com/deutschlandtakt) | Fits the model’s need to connect a desired service with prerequisites and investment. It does not prove the project’s cost claims. | Show the relationship `service goal → operating pathway → prerequisites → investment/effects`; never present infrastructure as an isolated shopping list. |
| En-ROADS pairs changing inputs with immediately updated graphs. Its detailed controls expose units, direct numeric entry, descriptions, related graphs, assumptions, and undo/redo. | [En-ROADS tutorial](https://docs.climateinteractive.org/projects/en-roads/en/latest/guide/tutorial.html) and [technical reference](https://docs.climateinteractive.org/projects/en-roads-reference-guide/en/latest/) | Fits exploratory scenario work. Its large graph inventory and dense simulator chrome would exceed this first release. | Use a few meaningful presets, direct numeric input alongside any slider, a visible baseline/current comparison, reset/undo, and an inspectable assumption trail. Do not reproduce its layout or add 100-output complexity. |
| Bundeshaushalt digital distinguishes receipts/expenditure and planned/actual values and supports year comparisons and filters. | [Bundeshaushalt digital](https://www.bundeshaushalt.de/DE/Bundeshaushalt-digital/bundeshaushalt-digital.html) | Fits the need to compare financial categories without losing their identities. Actual budget categories are not interchangeable with this project’s societal valuations. | Keep one-off/annual and public/household/society distinctions visible. Use comparison and filtering only where they answer a real question; no decorative dashboard. |
| GOV.UK documents keyboard and screen-reader use, user-adjustable presentation, and zoom to 400% without text spilling off screen. It also records unresolved assistive-technology concerns publicly. | [GOV.UK Design System accessibility statement](https://design-system.service.gov.uk/accessibility-statement/) | Fits a civic explanation tool and supplies a verification floor, not a visual identity. | Use native semantics, visible focus, keyboard/touch parity, zoom/reflow testing, and a public known-issues list. Do not treat a native disclosure or chart as automatically accessible without testing. |

## Interaction direction

1. **Orient before configuring.** The first screen states the question and limits, then offers one clear route into the worked example.
2. **Baseline versus scenario.** Every output identifies the comparator. No change is shown without its baseline and units.
3. **Guided first, inspectable second.** Presets carry the main flow; advanced assumptions remain available without overwhelming the first view.
4. **Evidence follows the number.** Selecting a figure opens source/derivation/assumption, data and price year, unit, formula, and completeness state.
5. **Three ledgers remain distinct.** Public cash, household effects, and societal effects have separate views. A combined appraisal view always exposes its components.
6. **Counterarguments are part of the path.** Each pathway contains its strongest failure mode and unresolved prerequisites, not a hidden footnote.
7. **Mobile is a real operating surface.** At 375–430px, controls become a deliberate sequence rather than a compressed desktop dashboard.

## Visual research boundary

The references support interaction and governance qualities; they do not determine a palette or typeface. The next design step should derive those from a small set of visual artefacts: working timetables, schematic network graphics, and public accounts tables. No stock photography is required. No DB trademark or protected visual asset will be used.

The visual system should favour:

- Schematic line and node relationships driven by actual scenario data.
- Tabular numerals, explicit units, and stable alignment for changing values.
- A restrained signal colour reserved for the current scenario/action, distinct from evidence and maturity encodings.
- Evidence and maturity by text/icon/shape as well as colour.
- Charts accompanied by readable values or tables; no hover-only tooltips.

It should avoid:

- A hero built around one giant metric.
- Equal card grids as the page’s main structure.
- Decorative gradients, glass surfaces, stock train photography, or animated network effects without data meaning.
- Red/green as the sole cost/benefit distinction.
- False map precision where the model only contains regional aggregates.

## Proposed five-line direction

**Product:** A DE/EN scenario explorer that lets non-specialists compare transport pathways for Germany and a Hannover/Wunstorf journey while inspecting projected costs, effects, and prerequisites over time.

**Character:** Methodical, direct, unsentimental.

**World:** A railway working timetable crossed with a public accounts ledger: schematic connections, exact units, visible revisions, and no rail-company branding.

**Moments:** Changing a scenario visibly recomposes the pathway and its three ledgers; selecting any figure opens its evidence and calculation trail.

**Signature:** A consistent evidence trail attached to every result, combining source status, technical maturity, unit, year, and the assumptions on which it depends.

## Risks and fallbacks

- **Risk:** “Methodical” becomes visually cold or bureaucratic. **Fallback:** use the worked journey and plain-language consequences to keep human purpose visible without emotional campaigning.
- **Risk:** Dense evidence overwhelms non-specialists. **Fallback:** concise status beside the value, full trail on explicit disclosure; never hide uncertainty entirely.
- **Risk:** Scenario controls imply more accuracy than the evidence supports. **Fallback:** show ranges, incompleteness, and maturity before adding further controls.
- **Risk:** A network graphic implies geographic precision. **Fallback:** use an explicitly schematic journey/pathway diagram unless actual geodata supports a map.
- **Risk:** Bilingual expansion breaks dense controls. **Fallback:** test German and English at mobile width before fixing token values and component dimensions.

## Research limits

No direct visitor interviews or usability tests have yet been performed. Search-demand research is not applicable to this non-acquisition thought-experiment tool. The sources above inform design qualities and verification practice; they do not validate the project’s transport economics.

## Next gate

Present the five-line direction for user approval. Only after approval should `web/DESIGN.md` receive concrete tokens and the UI implementation begin.
