## Context

The repository holds docs and OpenSpec scaffolding only. See proposal.md for the motivation. The app is a small static PWA that must work offline on Android and iOS, so the stack has to produce static files that can be precached, support a versioned service worker, and allow the timing logic to be tested on its own. The UI is small: a setup form, a live countdown screen and a completion screen.

## Goals / Non-Goals

**Goals:**
- A stack that builds static files, runs tests from the command line, and deploys from `main`.
- Timing logic that does not depend on the UI framework.

**Non-Goals:**
- Any user-facing behavior, real offline caching or install behavior. Those belong to later changes (#5 to #9).

## Decisions

### Preact, TypeScript, Vite, Vitest, vite-plugin-pwa
Preact has a runtime of about 4 KB and gives components and small reactive state for the countdown, forms and screens. TypeScript in strict mode catches mistakes in timing code at build time. Vite builds static files and Vitest shares its configuration. vite-plugin-pwa generates the versioned precache, which a later change configures to wait for idle.
Alternatives considered:
- Vanilla TypeScript: smallest output, but form validation and screen switching become hand-written DOM code.
- React: familiar, but about 45 KB for a three-screen app.
- Svelte: a reasonable swap with the same toolchain, but a less familiar syntax.
- No build step: no TypeScript, and a hand-written service worker with hand-built cache versioning.

### Timing engine kept framework-free
The schedule and phase calculations live in their own folder as plain TypeScript functions with no imports from the UI. This keeps them testable without a browser and lets the stack change without touching them.

### Default project-site URL
The site is served from `ngracilla.github.io/NextRound/`, so Vite's base is `/NextRound/` and the manifest and service worker use relative paths. This origin is shared with the account's other Pages sites, so storage keys are prefixed with the app name. Moving to a custom domain later is cheap before anyone installs the app and costly after: installed apps and saved settings would reset.
Alternatives considered: a custom subdomain (its own origin, but needs a domain) and a folder inside a user site (a second repo and cross-repo deploys).

### Deploy from main with GitHub Actions
A workflow builds the app and publishes it with the official Pages actions whenever `main` changes. Pull requests build and test but do not deploy.

### Versions
Dependency versions are looked up and pinned when the project is scaffolded, not taken from memory.

## Risks / Trade-offs

- The site only goes live after the pull request merges, so the live-URL check cannot happen before merge → verify on a local preview build for the pull request, then check the live URL right after merge. Issue #10 stays open until that check passes.
- A shared origin means another Pages site could read or overwrite NextRound's storage → prefix storage keys with the app name.
- Tooling versions may differ from what is documented → pin current versions and read the current docs while scaffolding.

## Migration Plan

New project, so nothing migrates. The deploy workflow is added in this change and runs on the first merge to `main`. To roll back, revert the pull request, which stops further deploys; the last published version stays up until a later deploy replaces it.
