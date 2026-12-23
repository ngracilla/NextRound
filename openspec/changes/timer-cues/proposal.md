## Why

People follow a workout by glancing at the screen, so every phase change and the last seconds of each phase must be unmistakable at a glance. This is the last slice of round 1 of the prototype (#5, #6, #7). Sound is phase two (#17, #1), so the cues are visual only. See issue #7.

## What Changes

- The banner (Get ready, Work, Rest) drops in at each phase change, after the stripe wipe from #6.
- The lead-in number ticks on each of its five seconds.
- The countdown ticks on each of the last five seconds of every work and rest interval. Intervals of five seconds or less tick at every second. Nothing ticks while paused.
- The done screen gets its celebration: the heading and total pop in, the emoji badge bounces, confetti falls and the total counts up from zero.
- All of this stops under reduced motion, while the colours, banners and text still change.

## Capabilities

### New Capabilities

- `timer-cues`: the visual cues that mark phase changes, the last seconds of a phase, and completion.

### Modified Capabilities

None. `timer-runner` is unchanged: the wipe, screens and timing stay as they are.

## Impact

- New code: `isFinalCountdown` in `src/engine/plan.ts`, `src/run/confetti.tsx` and a count-up in `src/run/done-screen.tsx`.
- Changed: `src/run/run-screen.tsx` and `src/run/workout.tsx` (the cue classes), `README.md`.
- The animation styles already exist in `components.css` and the style guide. No new dependencies and no new styles are expected.
- Sound cues stay in #17.
