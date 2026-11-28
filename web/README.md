# Great Movement — transport scenario explorer

Static Vite + React + TypeScript vertical slice for issue #10. The public UI is German/English; all content is keyed and localised so additional locale files can be added without rewriting components.

## Run

```sh
npm install
npm run dev
npm run build
npm test
npm run test:python
```

The prebuild step deterministically generates the local PNG icons used by the PWA manifest.

## Core flow

Follow the Wunstorf–Hannover journey, select a segment, change four independent levers, observe a real node-capacity dependency, inspect three separate ledgers, and open the evidence trail for every model figure.

The Germany network view provides public-finance context and an explicit incomplete national scenario state. It does not extrapolate municipalities or residents into a shuttle forecast.

## Model discipline

- `unknown` and `incomplete` are not zero.
- One-off investment and annual operating values are not added.
- Public, household and societal ledgers remain separate.
- sprinti values are regional planning references for twelve municipalities, not Wunstorf costs or a national forecast.
- No minute-by-minute timetable or measured travel time is claimed.
- Public cash payback remains incomplete until local cost, receipt and investment inputs exist.

Named functions live in `src/model/transport.ts`. Focused tests cover scenario dependencies and calculations. `src/model/fixtures/reference.json` is shared by Vitest and `scripts/verify_reference.py`; both implementations use a relative tolerance of `1e-12` in the Python check and ten decimal places in the TypeScript assertions.

The old generic shuttle extrapolation is deliberately not ported. Its assumption-driven place count and treatment of every operating hour as driven kilometres are not valid inputs for this slice.

## Verification contract

Before release, verify the production bundle in a real browser at 375, 390, 430, 768, 1024 and 1440 px. Check the main flow in both languages, keyboard/touch operation, evidence-dialog focus and Escape behaviour, reduced motion, reset/presets, zero console errors and zero missing assets.

The approved design contract is maintained in `web/DESIGN.md` on the design branch. No backend, analytics, account or server-side persistence is used.
