## Why

Nothing else can be built until the stack is chosen, the app builds and its tests run, and there is a place to deploy it. This change delivers an empty but working app, deployed, so every later change starts from a known-good base. Backlog: issue #10.

## What Changes

- Scaffold the app with Preact, TypeScript, Vite, Vitest and vite-plugin-pwa.
- Add a test runner with one sample test that runs from the command line.
- Add a minimal PWA configuration so the build works. Real offline and install behavior belongs to a later change.
- Add a GitHub Pages deploy workflow that publishes `main` to `ngracilla.github.io/NextRound/`.
- Record the stack and hosting decisions in `design.md`, and the build, test and layout commands in `AGENTS.md`.
- Update `README.md` with how to run the project.

## Capabilities

### New Capabilities

None. This change delivers tooling only and has no user-facing behavior, so it sets `skip_specs`.

### Modified Capabilities

None.

## Impact

- New project files at the repository root: a package manifest, build and test configuration, a source folder, and a deploy workflow under `.github/workflows/`.
- A new dependency set, pinned at the versions current when this change is built.
- A public site at `ngracilla.github.io/NextRound/`. Browser storage there shares an origin with the account's other Pages sites.
