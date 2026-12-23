## 1. Rules and storage

- [ ] 1.1 (agent) Add `src/engine/settings.ts` with the `Settings` type, the limits, `validate`, `totalSeconds`, `parseLength` and `formatTotal`, with tests for each scenario in `specs/timer-builder/spec.md` (7:45, 0:45, zero rest, limits, `1:30` and `90`, over an hour), and verify `npm test` passes and `npm run build` still accepts the engine boundary
- [ ] 1.2 (agent) Add `src/storage/settings-store.ts` (`nextround:settings`, defensive load, blocked storage) with tests using a fake `Storage` for each scenario in `specs/timer-defaults/spec.md`, and verify `npm test` passes

## 2. Setup screen

- [ ] 2.1 (agent) Add `src/setup/form.ts`, the pure function that turns the raw field text into values, errors and the total, with tests, and verify `npm test` passes
- [ ] 2.2 (agent) Add the invalid-field style to `components.css` and an example to the style guide, and verify both render in headless Chrome and the contrast test still passes
- [ ] 2.3 (agent) Build the setup screen in `src/setup/` and use it in `src/app.tsx`: the wordmark, the three rows with steppers and typed entry, the total, and Start with `onStart`, and verify in headless Chrome at 360px and 1280px wide that it matches the style guide
- [ ] 2.4 (agent) Save on valid edit and on Start, load on launch, and verify in headless Chrome that a changed count survives a reload, that clearing storage shows the starter values, and that an invalid edit is not saved

## 3. Docs

- [ ] 3.1 (agent) Update `README.md` (status and how to use the setup screen) and verify the text matches what the app does

## 4. QA and archive

- [ ] 4.1 (you) On a laptop in responsive mode, check first launch, editing with the steppers and by typing, a reload keeping your values, invalid entries blocking Start, and Clear site data returning to the starter values
- [ ] 4.2 (agent) Run `openspec archive` for this change after the (you) checks pass and before merging, and verify the change moves to the archive
