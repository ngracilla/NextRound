## 1. Scaffold

- [x] 1.1 (agent) Look up current versions of Vite, Preact, TypeScript, Vitest and vite-plugin-pwa, then scaffold the app with TypeScript strict mode and verify `npm run build` succeeds
- [x] 1.2 (agent) Set Vite's base to `/NextRound/` and verify a local preview of the build loads at that path with no missing assets
- [x] 1.3 (agent) Add a minimal vite-plugin-pwa configuration and verify the build produces a manifest and a service worker file
- [x] 1.4 (agent) Add an empty timing engine folder with no UI imports, and verify a lint or type check rejects an import from the UI folder

## 2. Tests

- [x] 2.1 (agent) Add Vitest with one sample test of a timing engine function and verify `npm test` passes from the command line

## 3. Deploy

- [ ] 3.1 (agent) Add a GitHub Actions workflow that builds and tests on pull requests, and verify it passes on this change's pull request
- [ ] 3.2 (agent) Add a Pages deploy job that publishes `main`, and verify the workflow file is valid by checking that GitHub parses it and runs the build job on this change's pull request
- [ ] 3.3 (you) Turn on GitHub Pages for the repository with GitHub Actions as the source, and verify in repository settings that the source is GitHub Actions

## 4. Documentation

- [x] 4.1 (agent) Record the build, test, preview and layout commands and the storage-key prefix convention in AGENTS.md, and verify each command runs
- [x] 4.2 (agent) Update README.md with the status and how to run the project, and verify the steps work from a clean checkout

## 5. Finish

- [ ] 5.1 (you) Preview the production build locally on a desktop browser and on a phone on the same network, and verify the page loads
- [ ] 5.2 (agent) Run `openspec archive` for this change after the (you) checks pass and before merging, and verify the change moves to the archive
