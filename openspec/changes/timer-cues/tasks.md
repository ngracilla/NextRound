## 1. Engine

- [x] 1.1 (agent) Add `isFinalCountdown` to `src/engine/plan.ts` with tests (no tick in the lead-in, 4 left is false, 3 left is true, the last second, a 3-second rest, a 45-second interval), and verify `npm test` passes and `npm run build` still accepts the engine boundary

## 2. Cues

- [x] 2.1 (agent) Drop the banner in at each phase change and tick the number during the final countdown, and verify in headless Chrome with `getAnimations()` that the banner animates once per phase, the number animates at 3, 2 and 1 and not at 4 or in the lead-in, a 3-second rest animates at every second, and nothing animates while paused
- [x] 2.2 (agent) Add the done-screen celebration: pop, bounce, confetti and the count-up, and verify in headless Chrome that confetti is present, the animations are running, and the total ends at the workout total (for example 7:45)
- [x] 2.3 (agent) Verify under reduced motion in headless Chrome that no animation runs through a whole workout, there is no confetti, and the done screen shows the final total at once

## 3. Docs

- [x] 3.1 (agent) Update `README.md` (status and what the cues are) and verify the text matches what the app does

## 4. QA and archive

- [ ] 4.1 (you) On a laptop in responsive mode, run a short workout (for example 3 intervals of 10 seconds with 5 seconds rest) and check the banner drop-in at each phase change, the ticks in the last 3 seconds only (none in the lead-in), no ticks while paused, and the done celebration; if you can, turn on reduced motion in your system settings and check that nothing animates
- [ ] 4.2 (agent) Run `openspec archive` for this change after the (you) checks pass and before merging, and verify the change moves to the archive
