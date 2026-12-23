## 1. Rules and storage

- [x] 1.1 (agent) Add `src/engine/settings.ts` with the `Settings` type, the ranges, `step`, `isValid`, `totalSeconds` and `formatLength`, with tests for each scenario in `specs/timer-builder/spec.md` (7:45, 0:45, zero rest, steps of 1 and 5, the edges, `1:35`, the longest total), and verify `npm test` passes and `npm run build` still accepts the engine boundary
- [x] 1.2 (agent) Add `src/storage/settings-store.ts` (`nextround:settings`, defensive load, blocked storage) with tests using a fake `Storage` for each scenario in `specs/timer-defaults/spec.md`, and verify `npm test` passes

## 2. Setup screen

- [x] 2.1 (agent) Build the setup screen in `src/setup/` and use it in `src/app.tsx`: the wordmark, the three rows with steppers (a held button repeats), the total, and Start with `onStart`, and verify in headless Chrome at 360px and 1280px wide that it matches the style guide
- [x] 2.2 (agent) Make the total numeral shrink to fit when it passes five characters, and verify in headless Chrome at 360px wide that the longest total (99 intervals of 59:55 with 59:55 rest) fits on screen
- [x] 2.3 (agent) Save on every change and on Start, load on launch, and verify in headless Chrome that a changed count survives a reload, that clearing storage shows the starter values, and that a damaged record shows the starter values

## 3. Docs

- [x] 3.1 (agent) Update `README.md` (status and how to use the setup screen) and verify the text matches what the app does

## 4. QA and archive

- [ ] 4.1 (you) On a laptop in responsive mode, check first launch, each stepper (including holding a button and the edges), a reload keeping your values, and Clear site data returning to the starter values
- [ ] 4.2 (agent) Run `openspec archive` for this change after the (you) checks pass and before merging, and verify the change moves to the archive
