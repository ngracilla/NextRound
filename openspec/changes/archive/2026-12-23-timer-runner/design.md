## Context

The setup screen from `timer-settings` calls `onStart(settings)` and the design system provides the surfaces, banners, numerals, progress bar, up-next block, controls, pause veil and done layout (see the style guide). The timing engine in `src/engine/` is plain TypeScript with no browser imports. Requirements are in `specs/timer-runner/spec.md`.

## Goals / Non-Goals

**Goals:**
- A workout that runs correctly from lead-in to done, with pause, resume and stop.
- All timing logic in the engine as pure functions that take a time as an argument, so tests can check any moment without waiting.
- Time derived from timestamps.

**Non-Goals:**
- Sound (phase two) and the rest of the visual cues in #7: the banner drop-in, the lead-in and final-countdown ticks, and the done-screen motion (pop, bounce, confetti).
- Keeping the screen awake (#8) and offline use (#9).
- Saving anything about a workout, and a confirm step on Stop.

## Decisions

**A plan, and a lookup into it.** `buildPlan(settings)` returns a list of phases: lead-in (5s), then work 1, rest 1, work 2 and so on, with no rest after the last interval and no rest phases at all when rest is zero. Each phase has a kind, a number and a length in seconds. `at(plan, elapsedMs)` returns the current phase, its seconds remaining and the next-up, or `done` once the elapsed time passes the plan's end. Time left is shown rounded up, so a 45-second interval reads 0:45 at its start and 0:01 at its end, and the next phase begins as it reaches zero.

**Session clock that survives pausing.** A session records when it started, how much time has been paused, and when the current pause began, if any. `elapsedMs(session, now)` subtracts paused time and freezes while paused. `pause`, `resume` and `start` return new sessions. All take `now` as an argument and are tested in Node. The done screen's total is the workout's length without the lead-in, the same figure `totalSeconds` gives for the setup screen.

**Wall-clock time.** The running screen reads `Date.now()` on a timer of about 200ms and on `visibilitychange`, and works the display out from the session each time. It never counts ticks. `Date.now()` rather than `performance.now()` because it keeps counting while a phone sleeps. A system clock change mid-workout would shift the timer, which is accepted for v1. The screen only re-renders when what it shows changes (phase, whole seconds, paused).

**One screen component, surface by phase.** `RunScreen` renders the lead-in, work and rest screens with the same structure and sets `data-surface` on the page root: cream for the lead-in and done, work for work, rest for rest. Paused sets `data-paused` on the page root, which fades in the pause veil. The up-next block shows Rest N, Interval N or Finish. The done screen is its own small component. The existing `nr-*` classes are used as they are, and a style change goes in `components.css` and the style guide.

**Screen wipe on phase changes.** When the phase changes, `RunScreen` mounts the design system's `.nr-wipe` overlay with the next screen's colour and stripes (its own `data-surface`, so the variables come from the same tokens). It holds the old screen, frozen at its last second, for about 400ms until the wipe covers it, then shows the new phase worked out from the clock at that moment, and fades the overlay out. Time keeps running underneath, so the new screen already shows the correct time left. Starting, Stop and the done screen's button change screens at once. With `prefers-reduced-motion` there is no overlay and the screen changes at once. The style guide's wipe demo uses the same markup and timings.

**Starting and stopping.** `App` holds `setup` or `running` state. Start passes the settings into a new session. Stop, and the done screen's button, return to `setup`, which loads the saved settings. Stop takes effect on one press, per the issue. A hold or confirm step can come later if mis-taps turn out to be a problem.

**Testing without waiting.** The engine is tested with explicit times. For the screens, the page's `Date.now` is replaced in headless Chrome so a whole workout can be stepped through in seconds, including a jump forward for the hidden-tab cases.

## Risks / Trade-offs

- [Timer throttled in hidden tabs] → The display is recomputed from timestamps on return, so throttling only delays updates.
- [A phase change during a wipe, or a pause during one] → The wipe belongs to the screen, not the clock: pausing freezes the timeline and the wipe finishes on its own, so nothing is lost.
- [Paused banner covers the frozen countdown] → This is the design-system layout as approved. Change it in a later slice if it bothers you in use.
- [Stop on a single press can be hit by accident] → Kept as the issue says. Easy to add a confirm later.
- [No sound, so the user must watch the screen] → By decision, v1 is visual only. #7 makes the phase changes easier to notice.
