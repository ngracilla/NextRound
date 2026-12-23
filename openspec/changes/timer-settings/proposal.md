## Why

The user sets up a workout once, and every later launch opens ready to start. This is the first screen of the app and the first slice of round 1 of the prototype (#5, #6, #7). See issue #5.

## What Changes

- Add the setup screen, built from the design system: the three questions (How many intervals? How long for each? How much rest?), a stepper on each, the total workout time, and a Start button.
- Add validation. A workout cannot start while a value is invalid, and the invalid field is marked and named.
- Add the total workout time, shown next to the settings.
- Save the latest valid settings in browser local storage and load them on every later launch.
- Add an error style for an invalid field to `components.css` and the style guide.
- Start is present but does nothing yet beyond saving the settings. The timer runner (#6) wires it up.

## Capabilities

### New Capabilities

- `timer-builder`: setting up a workout (interval count, interval length, rest length), validating it, and showing the total time.
- `timer-defaults`: remembering the latest valid settings between launches.

### Modified Capabilities

None. There are no existing specs.

## Impact

- New code: `src/engine/settings.ts` (rules and total time, no browser imports), `src/storage/settings-store.ts` (local storage), `src/setup/` (the setup screen), replacing the placeholder in `src/app.tsx`.
- Changed: `src/styles/components.css`, `style-guide.html` and `src/style-guide.ts` (the invalid-field style), `README.md`.
- No new dependencies.
- Local storage key: `nextround:settings`.
