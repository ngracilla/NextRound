## Why

This is the core of the app: run a configured workout and see where you are. It is the second slice of round 1 of the prototype (#5, #6, #7) and runs silently. See issue #6.

## What Changes

- Start on the setup screen begins the workout: a 5-second lead-in, then the work and rest intervals in turn, then a done screen.
- Add the running screens, built from the design system: the lead-in ("Get ready"), work, rest and done. Each shows the time left as the biggest thing on screen, a banner, the position ("Interval 3 of 8", "Rest 3 of 7"), a progress bar and an up-next line.
- Add Pause and Stop, visible at every point including the lead-in. Pause becomes Resume while paused and the screen shows the pause veil.
- Work out the time left from timestamps, so the display is right after the tab was hidden.
- Phase changes use the design system's stripe wipe, in the colours of the screen that follows. With reduced motion the screen changes at once.
- The done screen shows the total workout time (the lead-in and any paused time are not counted) and stays until the user returns to the start screen.
- Left to #7: the banner drop-in, the lead-in and final-countdown ticks, and the done-screen motion (pop, bounce, confetti).

## Capabilities

### New Capabilities

- `timer-runner`: running a workout through the lead-in, work and rest phases to completion, with pause, resume and stop.

### Modified Capabilities

None. `timer-builder` and `timer-defaults` are unchanged.

## Impact

- New code: `src/engine/plan.ts` and `src/engine/session.ts` (phases and elapsed time, no browser imports), `src/run/` (the running screens and the timer loop).
- Changed: `src/app.tsx` (switches between setup and running), `src/setup/setup-screen.tsx` only if Start needs a change (it already calls `onStart`), `README.md`.
- No new dependencies.
- Nothing is saved while running. The settings used are the ones passed in from Start.
