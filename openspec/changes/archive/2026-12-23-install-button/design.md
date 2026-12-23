## Context

Today `index.html` is the app, the Vite build has the app and style guide as pages, and `vite-plugin-pwa` already writes a manifest (name only, no icons or colours), a service worker, and injects the manifest link and the service-worker registration into every page. Requirements are in `specs/app-install/spec.md`. Browsers only offer to install over HTTPS, or on `localhost`.

## Goals / Non-Goals

**Goals:**
- An install button that works on Android, desktop Chrome and Edge, and shows the steps on iOS.
- A site that browsers consider installable, checked by the browser itself.

**Non-Goals:**
- The pictures and the explanation of the app (#12).
- Checking a full workout offline, the iOS hint inside the app, and holding updates until no workout is running (#9).

## Decisions

**Landing page at the root, app at `app.html`.** Vite builds three pages: `index.html` (landing, no Preact), `app.html` (the app, loading `src/main.tsx`) and `style-guide.html`. The manifest's `start_url` is `./app.html` and its `scope` stays `.`, which covers all three. An installed app therefore opens on the app, and the browser tab shows the landing page. Alternative: the app at the root and the landing page at a sub-path. Rejected, because you asked for the landing page at the root address.

**Install logic as a pure function.** `src/install/state.ts` takes what the page knows (already standalone, running on iOS, whether the browser has offered an install prompt, whether the wait has passed) and returns one of `checking`, `ready`, `ios`, `installed` or `unavailable`. `src/landing.ts` gathers those facts and draws the result. The decision and the iOS detection are tested in Node. The wiring is checked in headless Chrome, which can emulate an iPhone, the installed display mode, and the install prompt event.

**Waiting for the browser.** Chrome announces that it can install with a `beforeinstallprompt` event some time after load, and may not send it at all. The page shows "checking" at first and moves to "unavailable" after about two seconds if no event arrived, so an eligible browser does not flash a "cannot install" message.

**Icons from the app's own badge.** An HTML file draws the badge (the bicep on the mustard roundel with its brown ring, on cream) at the sizes needed, and headless Chrome saves each as a PNG, so no image library is needed. The maskable icon keeps the badge inside the central 80%, where platforms may crop. The generated PNGs are committed in `public/`, and the generator is committed in `scripts/` so they can be redone. A test reads each PNG's size and checks it against the manifest.

**Colours.** The manifest and the pages' `theme-color` use the cream from the tokens, matching the landing page and the setup screen.

**Service worker as it is.** `vite-plugin-pwa` is set to prompt for updates and nothing in the app calls the prompt, so a new version waits until every tab of the old one is closed. That is safe for a workout (it cannot be swapped mid-run) and is left as it is for #9 to design properly.

**HTTPS for phones.** A phone can only install from the live site, because the local preview is `http` on a network address. So the desktop Chrome check is made on `localhost` before the merge, and the phone checks are made on the live site after it.

## Risks / Trade-offs

- [Chrome does not send the install event, for example after the app was installed or dismissed several times] → The page then says that installing is not offered here, and the link to the browser still works.
- [Returning visitors see an old landing page until their tabs are closed, because of the waiting service worker] → Accepted for now. The update behaviour is #9's work.
- [iOS Chrome and other iOS browsers differ from Safari in how Add to Home Screen is reached] → The steps say "Share, then Add to Home Screen", which holds for Safari, and the page is tested only against the iPhone emulation in Chrome plus your own phone check.
- [Old bookmarks to `/NextRound/` now land on the landing page] → It is one click from the app.
- [Phone installs cannot be checked before the merge] → The pull request says `Refs #22`, so the issue stays open until you confirm the phone checks on the live site.
