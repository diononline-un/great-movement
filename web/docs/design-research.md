# Design research — transport scenario explorer

Status: revised research draft for explicit direction approval  
Issue: #8  
Revision: 2026-11-28  
Public languages at v1: German and English  
Internal documentation: English

## 1. Product decision being designed

A static, responsive DE/EN scenario explorer for publicly organised basic transport provision in Germany, with a concrete Hannover/Wunstorf journey. It is an inspectable model, not a campaign, party site, or predetermined nationalisation argument.

The first vertical slice must let a non-specialist do three things:

1. **Follow a journey** from a Wunstorf district through a feeder and rail connection to Hannover, including where the connection fails.
2. **Change parallel levers** and see the journey, network bottleneck, maturity, cost timing, and three ledgers respond.
3. **Audit any figure** back to its status, source, period, formula, assumptions, and uncertainty.

## 2. Revised five-line design direction

- **Product:** A bilingual, interactive journey-and-network instrument for testing transport provision in Germany and Hannover/Wunstorf, with lifecycle costs and three separate ledgers.
- **Character:** Visual, spatial, precise, and openly falsifiable; confident enough to show “unknown” and “not reached” without decorative certainty.
- **World:** A living schematic transport map crossed with a time–distance working diagram and a public evidence ledger—not a dashboard of disconnected KPI cards.
- **Moments:** A lever visibly reroutes or thickens a journey, exposes a bottleneck, and changes public, household, and societal balances independently; selecting any number opens its evidence trail.
- **Signature:** One continuous **journey spine** links place → departure → feeder → transfer → trunk → arrival → cost/evidence, while a network view explains why the scenario works or fails elsewhere.

This replaces the earlier, quieter “timetable plus public account book” emphasis. The accounting layer remains essential but supports the visual journey rather than dominating the first screen.

## 3. Visual references and what to borrow

### Deutschlandtakt target network and domino material

Borrow: dense but legible schematic geography, corridor hierarchy, node importance, and the idea that a local intervention changes a wider system.  
Do not borrow: an official-looking implication that the project is endorsed by Deutschlandtakt or that target infrastructure already exists.  
Source: https://www.deutschlandtakt.de/news-and-downloads/downloads/

### Historic and schematic working timetables

Borrow: time on one axis, journey progress on the other, diagonal service paths, overtaking/waiting, and visible connection dependencies.  
Do not borrow: tiny archival typography or a requirement to understand railway notation before using the page.

### Interaction research

- **ACUWPJbx:** viewport-scale SVG visualisation, time control, visible paths/trails, responsive information panels.
- **Yoiov5EL:** 50/50 map/content split and bidirectional selection between visual object and explanation.
- **mCqDVw3V:** consistent, short ease-out microinteractions; motion explains state change rather than decorating it.
- **SXGOIgHI:** asymmetrical typography and generous stage space only where they improve orientation; not the primary domain reference.

## 4. Two modes: Read and Operate

### Read mode

The default route answers: “What happens on this journey, why, and with what evidence?”

- Select a persona or journey purpose without requiring personal data.
- Scrub a day/time or choose a representative peak/off-peak/night case.
- Select a node or segment to see its operating role, capacity constraint, maturity, and source.
- Switch between journey, network, time–distance, and three-ledger explanations.
- Read a complete text/table alternative without interacting with the SVG.

### Operate mode

The same scene becomes an editable hypothesis:

- Toggle or parameterise parallel pathways: timetable/connections, on-demand, conventional upgrade, digital signalling, high speed, freight, and automation.
- Adjust service span, demand, pooling, fleet, and other only explicitly supported inputs.
- See dependency warnings directly on the affected segment.
- Compare baseline and scenario without losing the earlier state.
- Reset, share/export a static scenario configuration if implemented, and inspect all assumptions.

No hidden optimisation picks a preferred political outcome.

## 5. Vertical-slice information architecture

### A. Opening proposition

One plain-language question and one real journey, for example:

> Can a resident reach Hannover reliably without owning a car—and what would have to change?

Immediate controls: Deutsch/English, Read/Operate, Germany/Hannover–Wunstorf. No national total is the hero metric.

### B. Journey stage

A large schematic journey visual dominates the initial viewport:

- origin neighbourhood;
- walk/wait/book;
- sprinti or other feeder;
- Wunstorf station;
- transfer buffer;
- S-Bahn/regional trunk;
- Hannover destination.

Each segment carries state: available, constrained, failed, assumed, unknown, or not modelled. Colour is never the only encoding. Selecting a segment synchronises the explanation and evidence panel.

### C. Time–distance working diagram

A switchable view shows baseline versus scenario paths:

- waiting and transfer buffers;
- missed connection;
- service span gaps;
- additional travel from detours/pooling;
- capacity-related cancellation or inability to add service.

The diagram is data-driven but qualitative/unknown where timetable and operating inputs are missing. No fabricated minute-by-minute timetable is presented as real.

### D. Network consequence view

Zoom from the journey to Hannover node and Germany:

- trunk and feeder dependencies;
- fully utilised node/track constraint;
- new infrastructure as a separate scenario object;
- freight paths as a distinct layer, not an automatic passenger benefit;
- technology maturity shown on the object where it is deployed.

### E. Three ledgers over time

Public cash, households, and society are adjacent, separately scaled views:

- one-off investment;
- annual operation;
- annual financing;
- recurring public receipts;
- demonstrated public cash release;
- household cash and time separately;
- societal physical effects and monetisation separately.

A combined view may compare trajectories but must expose components and cannot add incompatible units. “No public cash payback” can coexist with positive household or societal effects.

### F. Evidence trail

Every figure opens the same structured evidence object:

- displayed value and localised unit;
- `documented`, `derived`, or `assumption`;
- data year, price year, publication date, scope, and denominator;
- source link and excerpt/locator where available;
- formula and input values for derived results;
- uncertainty, missing inputs, maturity, and overlap warnings;
- corrections or conflicts with older dossier values.

## 6. Content calibrated by current research

The design must support, not conceal, these findings:

- The old 5,000-place national shuttle result is assumption-driven, not a coverage estimate.
- A municipality count is not a fleet requirement.
- sprinti provides a real regional benchmark, but its 2024 cost plan and 2026 demand/fleet data belong to different periods.
- On-demand service can replace car trips and create new trips; self-reported substitution is not a measured net emissions effect.
- Connection assurance is a visible weakness in the Difu evaluation.
- Hannover’s capacity constraints can require physical infrastructure; integration is not only software.
- GoA4 on open mainline rail is research, while closed metro automation and limited GoA2 operation have different maturity.
- High speed, freight release, and digital capacity gains require project-specific mechanisms.
- Public finance scopes remain separate; SVIK and core-budget shifts cannot be read as an automatic service cut or summed as available cash.

## 7. Responsive and accessible composition

### Desktop, 1024 px and above

- Primary composition: visual stage plus contextual inspector, approximately 50/50 where content density allows.
- Journey/network/time views retain the same selection.
- Ledgers may use three columns only if axes and labels remain readable.

### Tablet, around 768 px

- Visual stage above or beside a collapsible inspector depending on orientation.
- No hover dependency; selected object remains visible when the keyboard focus moves.

### Mobile, 375–430 px

- Journey becomes a vertical, scroll-synchronised spine rather than a shrunken map.
- Time–distance view may pan horizontally only with an equivalent list/table and clear overflow cue.
- Operate controls use a bottom sheet or inline panel; no critical control is hover-only.
- Minimum 44 × 44 px touch targets, safe-area padding, visible focus, and persistent language/mode access.
- Charts have concise summaries plus complete accessible tables.

### Motion and resilience

- Short state transitions, about 160 ms where useful, with reduced-motion alternatives.
- No autoplay is needed to understand the model.
- SVG failure or disabled animation leaves semantic HTML and tables usable.
- No backend or database dependency; static content and model fixtures must be deployable as a static site.

## 8. Guardrails

1. No national cost hero number while coverage or demand is incomplete.
2. No zero substituted for unknown.
3. No addition of one-off and annual values.
4. No combination of public, household, and societal euros into an unexplained single benefit.
5. No map or chart without text/table equivalent and keyboard access.
6. No technology label without use-case-specific maturity.
7. No source year/price year/denominator hidden behind an ambiguous tooltip-only interaction.
8. No “AI-looking” card grid as a substitute for the journey/network model.
9. No partisan, dictator, capitalist-villain, or campaign language in the public UI.
10. No invented live data, visitor analytics, or usability validation.
11. DE and EN ship together; translatable content uses stable keys and `Intl.NumberFormat`, not hard-coded concatenated UI sentences.
12. Spanish, French, and Chinese must be addable through locale/content files without rewriting components.

## 9. Vertical-slice acceptance criteria

### Product and evidence

- A visitor can complete the Wunstorf→Hannover journey in Read mode without prior knowledge.
- At least two parallel levers produce visibly different journey/network states.
- At least one scenario fails because of a real dependency rather than always improving.
- Public, household, and societal ledgers remain distinct.
- Every displayed number has evidence status and source/formula/assumption metadata.
- Incomplete national coverage produces an explicit incomplete state.

### Visual and interaction

- The journey spine is the primary orientation device on desktop and mobile.
- Baseline versus scenario is visible in the same visual context.
- Selecting a visual segment and its textual explanation is bidirectionally synchronised.
- Unknowns and contradictions are designed states, not error pages.

### Technical and accessibility

- Static Vite + React + TypeScript implementation.
- DE/EN content parity; architecture accepts ES/FR/ZH through configuration/content.
- Verified at 375/390/430, 768, 1024, and 1440 px.
- Keyboard-only completion, visible focus, reduced motion, and no hover-only actions.
- Sector-specific named calculation functions and fixtures; Python parity and rounding tolerances documented where the old model is ported.

## 10. Approval boundary

This revision proposes the visual direction only. It does not approve implementation by itself. After explicit approval:

1. Create `web/DESIGN.md` from the approved direction and guardrails.
2. Finalise the typed sector/model contract and evidence fixtures.
3. Build the smallest complete DE/EN Wunstorf journey vertical slice.
4. Audit design, calculations, accessibility, responsive layouts, and browser behaviour before any release claim.
