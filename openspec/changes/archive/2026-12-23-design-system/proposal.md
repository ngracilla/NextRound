## Why

The visual design spike (#3) chose the "Varsity 70s" look. The app screens and the static landing page (#12) both need it, so it should live in one shared stylesheet, not be rebuilt per screen. This change builds that stylesheet and a style guide page. Backlog: issue #16.

## What Changes

- Add `tokens.css`: the palette, the stripe colours per background, the type families and scale, spacing, radii and the hard-shadow style, as CSS variables.
- Add `components.css`: the banner, stripe trim, chunky button, quiet Pause and Stop buttons, setup row and stepper, progress bar, outlined slanted numerals, notices (wake-lock warning and install notice), the pause veil, the screen wipe and the done confetti. All motion respects the reduced-motion setting.
- Self-host the two fonts (Graduate and Oswald) so they work offline.
- Add a style guide page built from the same CSS: swatches with hex values and contrast numbers, the type scale, each component, and the stripes on each background.
- Load the stylesheet in the app, without building any screen.
- Record the conventions for using the tokens in `AGENTS.md`, and the style guide link in `README.md`.

## Capabilities

### New Capabilities

None. This change delivers a stylesheet and a reference page, with no user-facing timer behavior, so it sets `skip_specs`.

### Modified Capabilities

None.

## Impact

- New files under `src/styles/`, a second page entry (`style-guide.html`) in the Vite build, and two font packages.
- The built site gains a style guide page at `https://ngracilla.github.io/NextRound/style-guide.html`.
- Later changes (#5, #6, #12) build their screens from these tokens and components.
- The reference prototype is `docs/design/visual-spike-prototype.html`, and the decisions are recorded on issue #3.
