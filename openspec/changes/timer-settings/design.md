## Context

The look is done: tokens, components and a style guide are in `src/styles/` (see the archived `design-system` change). `src/app.tsx` is a placeholder. The timing engine lives in `src/engine/` and may not import from outside it or use browser globals. There are no existing specs. Requirements are in `specs/`.

## Goals / Non-Goals

**Goals:**
- A setup screen that matches the approved prototype and the style guide.
- Rules, total time and parsing as plain TypeScript with unit tests.
- Settings saved and loaded without crashing when storage is missing, damaged or blocked.

**Non-Goals:**
- Running the workout, or what Start does after saving (#6).
- Screen transitions and cues (#7), wake lock (#8), install (#9).
- Landscape and desktop layouts. The page uses the existing single column.

## Decisions

**Rules in the engine, storage outside it.** `src/engine/settings.ts` holds the `Settings` type, the limits, `validate`, `totalSeconds`, `parseLength` and `formatTotal`. It imports nothing from outside `src/engine/`. `src/storage/settings-store.ts` talks to `localStorage` and takes a `Storage` as a parameter, so tests pass a fake one and the engine stays browser-free.

**Form logic as pure functions, no DOM test library.** The screen keeps the raw text of each field and turns it into values and errors with a pure function in `src/setup/form.ts`. Tests run in plain Node. The Preact component only renders that result, and is checked in headless Chrome. This avoids adding jsdom or a testing library for one screen. Alternative: a component test library. Rejected as a new dependency for little gain.

**Steppers plus typed entry.** Each value is a text field that can be edited, with − and + buttons beside it. The count steps by 1 and the lengths by 5 seconds. Buttons clamp to the valid range, so only typing can make a value invalid. Alternative: steppers only. Rejected because then the spec's invalid cases could never happen and long lengths would take many taps.

**When to save.** A valid edit saves straight away. An invalid edit keeps the raw text on screen and saves nothing, so the last valid saved record stays. Pressing Start also saves, so a user who accepts the starter values still gets a saved default. A fresh visit shows starter values (8 intervals, 0:45, 0:15) but saves nothing until the first valid edit or Start.

**Limits.** The spec adds upper limits the issue did not state: 99 intervals and 59:59 for the lengths. Without them the total could be unreadable. Over an hour the total shows as `h:mm:ss`, using a smaller numeral size class so it still fits a 360px phone.

**One record, defensive load.** Key `nextround:settings`, value `{"intervalCount":8,"intervalSec":45,"restSec":15}`. On load, anything that is not valid JSON with three in-range whole numbers counts as missing. Reads and writes are wrapped so a blocked storage cannot crash the app.

**Start for now.** The Start button is shown and disabled while any field is invalid. When valid it saves the settings and calls an `onStart` function. In this change `onStart` does nothing, and #6 will supply it. The setup screen takes `onStart` as a property so #6 adds no changes here.

**Invalid-field style.** A new `.nr-row--invalid` and `.nr-error` in `components.css`: an orange outline on the field and an orange message under it (4.70:1 on cream). The style guide gets an example, per the convention in `AGENTS.md`.

## Risks / Trade-offs

- [Typed entry on phones brings up keyboards and odd input] → Use `inputmode="numeric"` and accept both `m:ss` and plain seconds. Real-phone typing is not tested in this change, because QA is done on a laptop.
- [Starter values may confuse "first launch asks the user"] → The screen shows them as editable values, not as saved settings, and nothing is saved until the user acts.
- [The limits go beyond the issue text] → They are written into the spec, so they can be reviewed at plan approval.
- [Shared local storage with the account's other Pages sites] → Only the `nextround:` prefix is used, per `AGENTS.md`.
