## Context

The look is done: tokens, components and a style guide are in `src/styles/` (see the archived `design-system` change). `src/app.tsx` is a placeholder. The timing engine lives in `src/engine/` and may not import from outside it or use browser globals. There are no existing specs. Requirements are in `specs/`.

## Goals / Non-Goals

**Goals:**
- A setup screen that matches the approved prototype and the style guide.
- Rules, total time and stepping as plain TypeScript with unit tests.
- Settings saved and loaded without crashing when storage is missing, damaged or blocked.

**Non-Goals:**
- Running the workout, or what Start does after saving (#6).
- Typing a value directly, or finer control of seconds (v2).
- Screen transitions and cues (#7), wake lock (#8), install (#9).
- Landscape and desktop layouts. The page uses the existing single column.

## Decisions

**Rules in the engine, storage outside it.** `src/engine/settings.ts` holds the `Settings` type, the ranges, `step`, `isValid`, `totalSeconds` and `formatLength`. It imports nothing from outside `src/engine/`, and uses the existing `formatClock` for `m:ss`. `src/storage/settings-store.ts` talks to `localStorage` and takes a `Storage` as a parameter, so tests pass a fake one and the engine stays browser-free.

**Steppers only, no typing.** Each row shows its value with − and + buttons. The count steps by 1 and the lengths by 5 seconds, and the buttons stop at the edge of the range, so the screen can never hold an out-of-range value. Typing a value, and the invalid-entry handling it needs, is v2. This also means the screen needs no error style and no text-field behaviour on phones.

**No DOM test library.** `step`, the ranges and the total are pure functions tested in Node. The Preact component only renders the values, and is checked in headless Chrome. This avoids adding jsdom or a testing library for one screen.

**When to save.** Every change saves straight away, and pressing Start saves too. A fresh visit shows starter values (8 intervals, 0:45, 0:15) but saves nothing until the first change or Start.

**Ranges.** Count 1 to 99. Interval 5 seconds to 59:55. Rest 0 to 59:55. The issue gave only lower bounds. The upper bounds and the 5-second lowest interval keep the total readable and match the step size. The total is always `m:ss`. For the longest workout (99 intervals of 59:55 with 59:55 rest, about 11,800 minutes) the numeral is wider than usual, so its font size shrinks to fit once the text passes five characters.

**One record, defensive load.** Key `nextround:settings`, value `{"intervalCount":8,"intervalSec":45,"restSec":15}`. On load, anything that is not valid JSON with three in-range whole numbers counts as missing. Reads and writes are wrapped so a blocked storage cannot crash the app.

**Start for now.** The Start button is always enabled, because the values are always valid. It saves the settings and calls an `onStart` function. In this change `onStart` does nothing, and #6 will supply it. The setup screen takes `onStart` as a property so #6 adds no changes here.

## Risks / Trade-offs

- [Many taps to reach a long length, since there is no typing] → Holding a button repeats the step. If that proves too slow, typing comes in v2.
- [Starter values may blur "first launch asks the user"] → The screen shows them as editable values, not as saved settings, and nothing is saved until the user acts.
- [The ranges go beyond the issue text] → They are written into the spec, so they can be reviewed at plan approval.
- [Shared local storage with the account's other Pages sites] → Only the `nextround:` prefix is used, per `AGENTS.md`.
