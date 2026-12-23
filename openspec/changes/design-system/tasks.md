## 1. Tokens

- [x] 1.1 (agent) Create `src/styles/tokens.css` with the palette, per-surface stripe sets, type families and scale, spacing, radii and shadow tokens ported from the prototype, and verify the build still passes
- [x] 1.2 (agent) Add a unit test that reads the tokens and asserts the contrast ratios the design relies on (white and cream text on each surface, banner text, brown on mustard, the work-against-rest lightness gap), and verify `npm test` passes

## 2. Fonts

- [x] 2.1 (agent) Look up the current versions of the Graduate and Oswald font packages, install them, load Graduate 400 and Oswald 700 with `font-display: swap`, and verify the build output contains the woff2 files
- [x] 2.2 (agent) Measure the advance width of every digit 0 to 9 in the loaded Oswald 700 in headless Chrome, and verify all ten are equal; if not, add fixed-width digit cells and re-verify
- [x] 2.3 (agent) Record the total font file size in design.md, and verify it is noted whether it needs further subsetting

## 3. Components

- [x] 3.1 (agent) Create `src/styles/components.css` with the page frame and stripe trim driven by `data-surface`, and verify the three surfaces render the right colours in headless Chrome
- [x] 3.2 (agent) Add the banners (Work, Rest, Get ready), the primary button, the quiet Pause and Stop buttons, and verify each renders correctly in headless Chrome screenshots
- [ ] 3.3 (agent) Add the setup row, stepper, total-time hero and progress bar, and verify the setup layout matches the prototype in a screenshot
- [ ] 3.4 (agent) Add the outlined slanted numerals and the up-next block, and verify the countdown reads cleanly at phone and desktop widths
- [ ] 3.5 (agent) Add the notices (wake-lock warning and install notice) in this style, and verify both render in headless Chrome
- [ ] 3.6 (agent) Add the pause veil, the stripe wipe, the done confetti and the small motion touches, with all of them disabled under `prefers-reduced-motion`, and verify reduced motion shows no animation

## 4. Style guide page

- [ ] 4.1 (agent) Add `style-guide.html` as a second Vite page entry importing the shared CSS with no Preact, and verify the build emits it and it loads at `/NextRound/style-guide.html` from a local preview
- [ ] 4.2 (agent) Show the palette swatches with hex values and contrast numbers computed in the page, and verify the numbers match the unit test
- [ ] 4.3 (agent) Show the type scale, every component, the stripes on each background and the pause veil, and verify nothing is missing against the component list in proposal.md

## 5. App and docs

- [ ] 5.1 (agent) Import the stylesheet in the app entry and apply the base page styles, and verify `npm run build` and `npm test` pass and the app still loads at `/NextRound/`
- [ ] 5.2 (agent) Record the conventions in AGENTS.md (use tokens, never raw colours; where styles live; the style guide is the reference) and verify the commands section is still accurate
- [ ] 5.3 (agent) Update README.md with the style guide link and the new status, and verify the link works from a local preview

## 6. Finish

- [ ] 6.1 (you) Review the style guide page on a laptop in responsive mode, and choose where the PAUSED banner sits; report any look that differs from the prototype
- [ ] 6.2 (agent) Run `openspec archive` for this change after the (you) checks pass and before merging, and verify the change moves to the archive
