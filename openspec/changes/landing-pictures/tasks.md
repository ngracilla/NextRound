## 1. Pictures

- [x] 1.1 (agent) Add `scripts/make-screenshots.mjs`, generate the setup, work, rest and done images from a local preview, and verify by viewing each one that it shows the right screen

## 2. Landing page

- [x] 2.1 (agent) Add the swipe row to `components.css` and the style guide, and the four captioned pictures to `index.html`, with the one-line brand on phones, and verify in headless Chrome at 360×640, 390×844, 768×1024 and 1280×800 each scenario in `specs/app-install/spec.md`
- [x] 2.2 (agent) Verify that the Install button states still work, including the opened iOS steps, and that `npm test` and `npm run build` pass

## 3. Docs and notes

- [x] 3.1 (agent) Update `README.md` and `AGENTS.md` with the pictures and the command that remakes them, and verify the command runs as written
- [x] 3.2 (agent) Comment on #9 that the landing page's offline mention belongs there, and that the two font files are missing from the offline cache list, and verify the comment shows on the issue

## 4. QA

- [ ] 4.1 (you) On a laptop, run `npm run build` and `npm run preview`, open http://localhost:4173/NextRound/ in responsive mode at phone size and at full width, and check the pictures, captions, swiping and the Install button

## 5. Archive

- [ ] 5.1 (agent) Run `openspec archive` for this change after 4.1 passes, and verify the change moves to the archive
