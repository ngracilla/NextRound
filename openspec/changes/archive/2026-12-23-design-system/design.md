## Context

The look is decided: see the note on issue #3 and the reference prototype at `docs/design/visual-spike-prototype.html`. This change turns that prototype into reusable CSS. See proposal.md for the motivation. The app is a Preact and Vite project served from `/NextRound/`, and the landing page (#12) will be a static page that must reuse the same look without depending on Preact.

## Goals / Non-Goals

**Goals:**
- One source for colours, type and components, usable from the app and from plain HTML.
- A style guide page that shows the whole system and proves the CSS works outside Preact.
- Fonts that work offline.

**Non-Goals:**
- Building any app screen. Screens come in later changes.
- Landscape and desktop layouts, deliberately deferred in the spike.
- A real app icon. The bicep emoji stays as the stand-in.

## Decisions

### Plain CSS files with custom properties
Tokens and components are plain CSS files in `src/styles/`, using CSS custom properties. Preact components and static pages use the same class names. No CSS-in-JS and no CSS framework.
Alternatives considered: CSS modules or a utility framework (both tie the styles to the app build and make the static landing page harder); a Sass pipeline (extra tooling for a small system).

### Tokens first, no raw colours in components
Components reference tokens only. The stripe colours come from three variables set per background, with mustard always the middle band:

| Surface | Stripe 1 | Stripe 2 | Stripe 3 |
| --- | --- | --- | --- |
| cream (setup, lead-in, done) | orange | mustard | teal |
| work | cream | mustard | brown |
| rest | cream | mustard | tangerine |

A `data-surface` attribute on the page root (`cream`, `work`, `rest`) selects the background and the stripe set, so no screen has to know about stripes.

### Multi-page Vite build
The build has two entries: `index.html` (the app) and `style-guide.html`. Both import the same CSS. The landing page can later be a third entry. The built CSS carries hashed file names, which is fine because every page is built together.
Alternatives considered: a separate static-site folder with a copied stylesheet (two copies drift apart).

### Fonts self-hosted through packages
Graduate (400) and Oswald (700) come from their `@fontsource` packages, which ship woff2 files for the Latin character set. Vite bundles and hashes them, and they join the precache. Only the woff2 files are referenced, not the packages' woff fallbacks. Measured size: Graduate 400 is 6.0 kB and Oswald 700 is 12.7 kB, about 18.7 kB in total. That is small enough that no custom subsetting step is needed.
Alternatives considered: loading from a font service (breaks offline and leaks a request per visit); running a subsetting tool (more tooling for a small gain).

### Digit width
The countdown must not shift sideways as digits change. Measured in headless Chrome at 200px, Oswald 700's digits are not all the same width (the "1" is 77px, the "0" is 110px) and the font has no tabular figures, so `font-variant-numeric: tabular-nums` changes nothing. Each digit is therefore wrapped in a fixed-width cell of 0.56em (`.nr-digit`, built with `digitsHtml()`), which is slightly wider than the widest digit. After the change, all ten cells measure the same.

### Contrast is tested, not asserted
A unit test reads the tokens and asserts the contrast ratios the design depends on (text on each surface, banner text, a check that orange and teal are never used against each other). The style guide page shows the same numbers, computed in the page.

### Motion is opt-out
Every animation (wipe, veil, banner drop, tick, bounce, confetti) is defined in `components.css` and switched off under `prefers-reduced-motion`.

## Risks / Trade-offs

- The font packages add weight to the precache → measured at about 18.7 kB for both, so no further subsetting.
- The prototype grew by successive edits and has dead rules (the rejected directions A, B and C) → port only the chosen direction, not the file.
- The big outlined numerals use a text outline that may look heavy at small sizes → show them at several sizes on the style guide and let the developer review.
- The prototype was only checked on a laptop → the style guide review is also on a laptop in responsive mode, as the developer prefers; real-device checks stay in the offline and install change.

## Migration Plan

Nothing to migrate: the app has no styled screens yet. The change ships with the normal deploy from `main`. To roll back, revert the pull request.

## Open Questions

- Where the PAUSED banner sits relative to the frozen countdown. The prototype centres it over the number, which hides part of it. The style guide shows it; the developer picks the position during review, and it only affects one component.
