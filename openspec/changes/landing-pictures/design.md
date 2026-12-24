## Context

The landing page is static HTML (`index.html`) with the shared stylesheet and a small script for the Install button. `scripts/make-icons.mjs` already drives headless Chrome. The app works out its screen from `Date.now()`. Requirements are in `specs/app-install/spec.md`.

## Goals / Non-Goals

**Goals:**
- Pictures that match the real app and can be remade with one command.
- A row that works with no script.

**Non-Goals:**
- Page dots, arrows or auto-advance.
- Manifest `screenshots` for the browser's install dialog.
- Offline claims, or caching the pictures for offline use (#9).

## Decisions

**Swipe row with CSS scroll snapping.** A list in a sideways scroll container with `scroll-snap`, focusable so the arrow keys work. The scrollbar is left visible for mouse users. Alternatives: a scripted carousel (more code, no gain) and a section below the fold (not chosen in planning).

**Sizes.** The picture height follows the screen height, so the Install button stays on the first screen. Each slide is wider than its picture if need be, so captions wrap to two or three lines, and narrower than the screen, so the next one peeks in. When all four fit, the row is centred. The sizes scale smoothly and there is no breakpoint, so the pictures do not jump as the window is resized. Each picture has a 1-pixel hairline around it.

**Pictures from the built app.** `scripts/make-screenshots.mjs` takes the address of a running preview, sets a sample workout (8 intervals of 45 seconds, 15 seconds rest) in local storage, presses Start, and moves `Date.now()` forward to reach work, rest and done. Reduced motion is emulated so no wipe or confetti is caught half way. Alternatives: screenshots by hand (drift, uneven) and live HTML mock-ups (not taken from the real app, as the issue asks).

**WebP files under `src/`.** Chrome saves WebP directly, and Vite gives files referenced from `index.html` hashed, base-aware addresses. They are not in the service worker's cache list, so installing the app does not download them.

**The layout is a shared component.** The row goes in `components.css` with `nr-` class names and is shown in the style guide, as `AGENTS.md` requires.

## Risks / Trade-offs

- [The pictures are small on a phone] → Accepted when the swipe row was chosen. The captions carry the meaning.
- [The pictures go stale when a screen changes, for example with #20] → Rerun the script.
- [The landing page opened offline shows no pictures] → The installed app opens on the app page, not here. The text alternatives and captions remain.
