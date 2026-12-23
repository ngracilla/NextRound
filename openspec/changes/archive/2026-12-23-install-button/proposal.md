## Why

Visitors to https://ngracilla.github.io/NextRound/ should be able to install NextRound as an app. This is the minimum for today's MVP: an install button on a static landing page. The full landing page, with pictures and an explanation, stays in #12, and offline checks and update handling stay in #9. See issue #22.

## What Changes

- The site root becomes a static landing page, built from the shared stylesheet with no Preact: the wordmark and badge, the tagline, one Install button, and a small "Open in your browser" link.
- The app moves to `/NextRound/app.html`.
- The Install button works by situation: it opens the browser's install prompt where there is one (Android, desktop Chrome and Edge), it shows the Add to Home Screen steps on iOS, it says so when the app is already installed, and it says so where installing is not possible.
- The web manifest becomes installable: app name and colours, the start page `app.html`, standalone display, and icons (192 and 512 pixels, a maskable one, and an Apple touch icon).
- The icons are made from the app's own badge, with a script kept in the repository.
- `README.md` and `AGENTS.md` give the new addresses.

## Capabilities

### New Capabilities

- `app-install`: installing the app from the landing page, and the manifest and service worker that let browsers offer it.

### Modified Capabilities

None. The existing specs (`timer-builder`, `timer-defaults`, `timer-runner`, `timer-cues`) are unchanged: the app behaves the same, at a new address.

## Impact

- New: `index.html` becomes the landing page, `app.html` is the app's page, `src/landing.ts`, `src/install/` (the install logic), `public/` icons, and `scripts/` for the icon generator.
- Changed: `vite.config.ts` (three pages, the full manifest), `README.md`, `AGENTS.md`.
- No new dependencies. The service worker and its registration already come from `vite-plugin-pwa`.
- Anyone who bookmarked `/NextRound/` now lands on the landing page, one click from the app.
- Left for later: pictures and the explanation (#12), offline checks and update handling (#9).
