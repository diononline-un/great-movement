# Great Movement — approved transport design contract

Status: approved design direction; implementation contract  
Issue: #8  
Implementation issue: #10  
Approval: explicitly granted by the repository owner on 2026-11-28  
Public languages at v1: German and English  
Internal documentation: English

## 1. Approved five-line direction

- **Product:** A bilingual, interactive journey-and-network instrument for testing transport provision in Germany and Hannover/Wunstorf, with lifecycle costs and three separate ledgers.
- **Character:** Visual, spatial, precise, and openly falsifiable; confident enough to show “unknown” and “not reached” without decorative certainty.
- **World:** A living schematic transport map crossed with a time–distance working diagram and a public evidence ledger—not a dashboard of disconnected KPI cards.
- **Moments:** A lever visibly reroutes or thickens a journey, exposes a bottleneck, and changes public, household, and societal balances independently; selecting any number opens its evidence trail.
- **Signature:** One continuous **journey spine** links place → departure → feeder → transfer → trunk → arrival → cost/evidence, while a network view explains why the scenario works or fails elsewhere.

The accounting layer supports the visual journey. It must not turn the opening screen into a collection of KPI cards or a predetermined nationalisation argument.

## 2. First vertical slice

The first complete user flow is:

1. Follow a schematic Wunstorf → Hannover journey in German or English.
2. Select journey segments and inspect their role, state, dependency, maturity, and evidence.
3. Switch between journey, time–distance, and network views without losing selection or scenario state.
4. Change parallel levers in Operate mode and compare baseline with scenario.
5. Observe at least one dependency failure: additional train services cannot simply be ordered while the relevant Hannover tracks are fully utilised.
6. Inspect public, household, and societal ledgers separately, including incomplete costs and non-payback states.
7. Open any displayed model figure to inspect its status, period, scope, source or formula, and uncertainty.

The regional sprinti figures are reference values for a twelve-municipality system. They are not Wunstorf scenario costs and are never multiplied into a national total.

## 3. Visual system

### Composition

- Compact product header with language and mode controls persistently available.
- Asymmetric opening: one concrete journey question, restrained explanatory copy, no marketing hero metric.
- Desktop workbench: visual stage and contextual inspector in an approximately 50/50 split.
- The journey spine is the primary orientation device. Network and time–distance views are alternative projections of the same scenario state.
- Contextual panels use ruled sections and whitespace rather than nested cards.
- Below the workbench: three ledgers, time horizons, parallel pathway register, and evidence register.

### Typography

- Rubik Light/Regular for headings, controls, labels, and numeric UI.
- PT Serif for explanatory long-form copy where it improves reading.
- Tabular numerals for model values.
- Body copy is at least 16 px with 1.5–1.75 line height and a 65–75ch measure where appropriate.
- Large headings use weight, scale, and spacing rather than all-caps repetition. Small uppercase labels are reserved for compact metadata.

### Colour and material

Primitive reference palette:

- cool off-white `#f5f9fb` and warm light grey `#e5e5e5` for surfaces;
- dark ink `#363e40` for primary text;
- muted blue-grey `#607889` for secondary metadata;
- golden yellow `#ffca34` for primary actions and selected states;
- sage `#aabb87` for scenario paths;
- cornflower `#5d80d9` for reference/baseline paths where contrast permits;
- mustard `#caa266` for assumptions and caution.

Semantic OKLCH tokens are derived from this palette in three tiers: primitive → semantic → component. Dark ink, rather than colour alone, carries text and meaning. Yellow always uses dark text. Status is encoded by label, line style, and shape as well as colour.

Material is flat and precise: thin ruled lines, clear schematic geography, no gradients, glass, decorative noise, or oversized shadows.

### Signature detail

The selected journey object remains synchronised across:

- the visual route or network;
- the textual segment list;
- the inspector;
- the evidence object.

Scenario paths visibly change route, continuity, or thickness. A failed dependency remains visible as a failed path rather than being converted into a generic warning toast.

## 4. Motion

- UI transitions use 160 ms ease-out where useful.
- Only transform and opacity are animated for interface transitions.
- Scenario path changes are immediate and interruptible; no autoplay is required.
- Content is visible without animation.
- `prefers-reduced-motion` removes non-essential transitions and scroll choreography.
- No hover-only explanation or interaction.

## 5. Responsive contract

### 375–430 px

- Single-column reading order with persistent language/mode access.
- The journey becomes a vertical spine, not a scaled-down desktop map.
- Inspector and Operate controls appear inline at a predictable location.
- Every touch target is at least 44 × 44 px.
- No page-level horizontal overflow. If a detailed chart needs a wider canvas, it has an explicit overflow cue and a complete list/table alternative.
- Safe-area padding is respected where edge-to-edge or fixed elements are used.

### Around 768 px

- Visual stage above the inspector or in a balanced two-column layout only when labels remain readable.
- Selected content stays visible when keyboard focus moves.

### 1024 px and above

- Visual stage and inspector use the split workbench.
- Three ledgers may sit side by side only with independent headings, units, and states.

Verify at 375, 390, 430, 768, 1024, and 1440 px.

## 6. Modes and controls

### Read

- Journey, time–distance, and network views.
- Selectable segments with a complete semantic text alternative.
- Scenario summary and evidence access without requiring control changes.

### Operate

- Explicit parallel levers, not a forced maturity sequence.
- Presets and reset are optional convenience controls; every control must change real state.
- Dependency warnings are attached to the affected segment and scenario outcome.
- No hidden optimiser and no preferred political result.

The vertical slice supports four levers:

1. on-demand feeder;
2. coordinated connections;
3. additional regional/S-Bahn service;
4. conventional Hannover node capacity expansion.

Digitalisation, high speed, freight, and automation remain visible in the pathway register with use-case-specific maturity. They are not given fake quantitative controls before application-specific model inputs exist.

## 7. Evidence and calculation contract

Every model figure has:

- stable ID and translation keys;
- value or range/unknown state, currency, and unit;
- `documented`, `derived`, or `assumption` status;
- data year, price year, publication date where available;
- geographical and institutional scope and denominator;
- source link/locator or explicit assumption statement;
- formula and input values for derived results;
- uncertainty, missing inputs, overlap warning, and maturity where relevant.

Rules:

1. `unknown` is not zero.
2. One-off and annual values are never added.
3. Public, household, and societal values are never collapsed into an unexplained benefit.
4. Household time and physical societal effects stay separate from monetised values.
5. Public cash payback excludes societal valuations and household time benefits.
6. Different years and scopes remain visibly attached to regional benchmark values.
7. Self-reported mode substitution is not presented as measured net emissions reduction.
8. Incomplete national coverage returns an incomplete state, not a precise total.
9. Core budget, SVIK, KTF, grants, loans, equity, and fare receipts remain distinct instruments.
10. All calculations use named sector-specific functions and focused fixtures; no generic formula engine.

## 8. Accessibility and resilience

- Semantic landmarks, headings, buttons, lists, and tables.
- Visible `:focus-visible`; keyboard-only completion of the core flow.
- Evidence drawer/dialog has a labelled close control, Escape handling, focus containment, and focus restoration.
- Charts have concise summaries and complete textual/tabular alternatives.
- State is never communicated by colour alone.
- Text and essential controls meet WCAG contrast expectations.
- Reduced motion is respected.
- SVG or animation failure leaves semantic content usable.
- German and English content ship together. Spanish, French, and Chinese can be added through locale/content configuration without component rewrites.

## 9. Content tone

Public UI language is factual, plain, and non-partisan. It asks:

- Who pays?
- Who benefits?
- Who loses revenue, assets, or control?
- Which transitions, compensation, and power checks would be needed?

It does not use campaign language or literal dictator/capitalist-villain metaphors. Counterarguments, unresolved prerequisites, and contradictory evidence are normal product states.

## 10. Release gates

- Production build and focused calculation tests pass.
- Shared Python/TypeScript reference fixtures agree within documented rounding tolerances.
- All visible controls perform an observable action.
- DE/EN content parity, including long strings and localised numbers.
- No missing evidence status on a model figure.
- Real-browser verification at all required widths.
- Zero browser console errors and zero missing assets.
- Keyboard, touch, reduced-motion, dialog, and reset behaviour checked.
- No public-release or usability-validation claim without the corresponding actual step.
