## 1. Installable app

- [x] 1.1 (agent) Add the icon generator in `scripts/` that draws the badge on cream and saves PNGs with headless Chrome, generate the 192, 512, maskable 512 and Apple 180 icons into `public/`, add a test that reads each PNG's size, and verify `npm test` passes and the icons look right when viewed
- [ ] 1.2 (agent) Move the app to `app.html`, make `index.html` a placeholder landing page, build all three pages, and set the full manifest (name, `start_url` to `app.html`, scope, standalone, colours, icons) with the Apple icon and theme-colour tags on each page, and verify the built manifest and pages, that the app loads at `/NextRound/app.html` from a local preview, and that Chrome's own installability check reports no errors

## 2. Install logic

- [ ] 2.1 (agent) Add `src/install/state.ts` with the install-state decision and the iOS detection, with tests for each scenario in `specs/app-install/spec.md` (offered, iOS including iPadOS, installed, unavailable after the wait, still checking before it), and verify `npm test` passes

## 3. Landing page

- [ ] 3.1 (agent) Build the landing page (wordmark and badge, tagline, Install button, the message line, the "Open in your browser" link, and the iOS steps) and `src/landing.ts`, and verify in headless Chrome at 360px and 1280px wide that it matches the design system
- [ ] 3.2 (agent) Verify in headless Chrome each button state: the install prompt opens when the browser's event is sent, the iOS steps show under iPhone emulation, the installed state shows in standalone display mode, the unavailable message shows after the wait when no event comes, and the "Open in your browser" link loads the app

## 4. Docs

- [ ] 4.1 (agent) Update `README.md` and `AGENTS.md` with the landing page, the app's new address and the preview addresses, and verify the addresses match what the build serves

## 5. QA

- [ ] 5.1 (you) On a laptop in desktop Chrome, run `npm run build` and `npm run preview`, open http://localhost:4173/NextRound/, check the landing page, press Install and open the installed app, and check "Open in your browser"
- [ ] 5.2 (you) After the merge, on the live site, install from the landing page on an Android phone, check the Add to Home Screen steps on an iPhone and open the installed app, and tell me the result so the issue can be closed

## 6. Archive

- [ ] 6.1 (agent) Run `openspec archive` for this change after 5.1 passes and before merging, and verify the change moves to the archive. Task 5.2 can only be done on the live site after the merge, so it stays open and is tracked on issue #22, which the pull request references with `Refs #22` and not `Fixes`
