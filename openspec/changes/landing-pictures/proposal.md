## Why

A first-time visitor to https://ngracilla.github.io/NextRound/ sees a name, a tagline and an Install button, with nothing that shows what the app does. See issue #12. The install button and the iOS steps it asks for already shipped with #22, so what is left is the explanation and the pictures.

## What Changes

- The landing page shows four pictures of the real app, each with a one-line caption, in a row between the name and the Install button: setup, work, rest and done.
- On a narrow screen the row is swiped, with the next picture peeking in. On a wide screen all four show side by side.
- The badge and the name sit on one line at every size, to give the pictures room. The Install button stays visible without scrolling.
- One sentence under the name says what the app is for, in place of the tagline: "Set your intervals once, then just train while NextRound keeps the time."
- A footer on the landing page says who made the app, with links to https://www.nickgracilla.com, Twitter and LinkedIn.
- A script in the repository takes the pictures from the built app, so they can be redone when a screen changes.
- The page does not mention offline use, sound or the screen staying on, which are not all there yet. The offline mention is noted on #9.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `app-install`: the landing page also explains the app with captioned pictures.

## Impact

- Changed: `index.html`, `src/styles/components.css`, the style guide, `README.md`, `AGENTS.md`.
- New: a screenshot script in `scripts/` and four images under `src/`.
- No new dependencies, and no change to the app's own screens or to `src/landing.ts`.
