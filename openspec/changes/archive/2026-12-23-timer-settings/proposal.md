## Why

The user sets up a workout once, and every later launch opens ready to start. This is the first screen of the app and the first slice of round 1 of the prototype (#5, #6, #7). See issue #5.

## What Changes

- Add the setup screen, built from the design system: the three questions (How many intervals? How long for each? How much rest?), a stepper on each, the total workout time, and a Start button.
- Lengths are shown as minutes and seconds (`m:ss`). Their buttons step by 5 seconds and stop at the edges of the range. Typing a value is not in v1.
- Add the total workout time, shown next to the settings.
- Save the latest settings in browser local storage and load them on every later launch.
- Check saved settings when loading, and show the first-launch setup if they are missing or damaged.
- Start is present but does nothing yet beyond saving the settings. The timer runner (#6) wires it up.

## Capabilities

### New Capabilities

- `timer-builder`: setting up a workout (interval count, interval length, rest length) with steppers, the allowed ranges, and the total time.
- `timer-defaults`: remembering the latest settings between launches.

### Modified Capabilities

None. There are no existing specs.

## Impact

- New code: `src/engine/settings.ts` (rules and total time, no browser imports), `src/storage/settings-store.ts` (local storage), `src/setup/` (the setup screen), replacing the placeholder in `src/app.tsx`.
- Changed: `README.md`.
- No new dependencies.
- Local storage key: `nextround:settings`.
- Left for v2: typing a value directly, and finer control of seconds. The issue's invalid-entry cases only arise with typing, so they are covered here by the ranges and the load check.
