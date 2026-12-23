## 1. Engine

- [x] 1.1 (agent) Add `src/engine/plan.ts` with `buildPlan` and `at`, and tests for each phase-sequence, position, next-up and display-rounding scenario in `specs/timer-runner/spec.md` (three intervals with rest, zero rest, one interval, the lead-in, exact boundaries, past the end), and verify `npm test` passes and `npm run build` still accepts the engine boundary
- [x] 1.2 (agent) Add `src/engine/session.ts` with `start`, `pause`, `resume` and `elapsedMs`, and tests for the pause and resume, pause-in-lead-in and total-time scenarios, and verify `npm test` passes

## 2. Screens

- [x] 2.1 (agent) Build `src/run/` with the timer loop and the lead-in, work and rest screens, Pause or Resume and Stop, and the pause veil, and verify with a replaced `Date.now` in headless Chrome at 360px wide that each phase shows the right banner, surface, label, countdown and next-up
- [x] 2.2 (agent) Add the done screen with the total workout time (no lead-in) and the button back to the start screen, and verify in headless Chrome that it shows 7:45 for 8 intervals of 45 seconds with 15 seconds rest and stays until the button is pressed
- [x] 2.3 (agent) Play the stripe wipe on each phase change in the next screen's colours, with no wipe on Start, Stop or the done button and none under reduced motion, and verify in headless Chrome that the overlay appears on a phase change, that the new screen shows the correct time after it, and that reduced motion changes the screen at once
- [x] 2.4 (agent) Switch `src/app.tsx` between the setup and running screens, and verify in headless Chrome a full workout from Start to done, pause and resume, stop from the lead-in, work and rest, a zero-rest workout, and a jump of the clock for the hidden-tab cases

## 3. Docs

- [x] 3.1 (agent) Update `README.md` (status and what Start does) and verify the text matches what the app does

## 4. QA and archive

- [x] 4.1 (you) On a laptop in responsive mode, run a short workout (for example 3 intervals of 10 seconds with 5 seconds rest) from Start to done, check pause and resume, Stop in each phase, and the done screen's button; if you can, also check on a phone, including switching to another app and back
- [x] 4.2 (agent) Run `openspec archive` for this change after the (you) checks pass and before merging, and verify the change moves to the archive
