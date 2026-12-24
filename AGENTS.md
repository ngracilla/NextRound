# NextRound

Web application for running a workout of timed intervals with rest between them. Changes are planned with OpenSpec in `openspec/`.

## Commands (run from the repository root)

Install dependencies:

    npm ci

Run the dev server:

    npm run dev

Unit tests:

    npm test

Production build (type-checks the app and the timing engine, then builds):

    npm run build

Serve the production build locally. The landing page is at http://localhost:4173/NextRound/, the app at http://localhost:4173/NextRound/app.html and the style guide at http://localhost:4173/NextRound/style-guide.html:

    npm run preview

## Layout

- `index.html`: the static landing page at the site root (no Preact, logic in `src/landing.ts`). `app.html`: the app's page. `style-guide.html`: the style guide. All three share the CSS in `src/styles/`.
- `src/`: app code (Preact and TypeScript)
- `public/`: the app icons, made by `node scripts/make-icons.mjs` (Chrome required)
- `src/landing-shots/`: the landing page's pictures of the app, made by `node scripts/make-screenshots.mjs` while `npm run preview` is running (Chrome required). Retake them when a screen changes.
- `src/engine/`: the timing engine, plain TypeScript with no UI or browser imports. Tests sit next to the code as `*.test.ts`.
- `.github/workflows/ci-deploy.yml`: builds and tests every pull request, and deploys `main` to GitHub Pages
- `openspec/`: specs and changes; `docs/`: handover and notes

## Conventions

- TypeScript strict mode. Keep the timing engine free of imports from outside `src/engine/`: `tsconfig.engine.json` rejects them, and `npm run build` checks it.
- The site is served from `https://ngracilla.github.io/NextRound/`, so Vite's base is `/NextRound/`. Use relative or base-aware paths for assets.
- Browser storage is shared with the account's other GitHub Pages sites: prefix every local storage key with `nextround:`.
- Styling: use the tokens in `src/styles/tokens.css` (`--nr-*`) and never write raw colours or font names in components. Shared styles live in `src/styles/`, class names start with `nr-`, and the surface (cream, work or rest) is chosen with `data-surface` on the page root. The style guide (`style-guide.html`, live at `https://ngracilla.github.io/NextRound/style-guide.html`) is the reference: add a new component there when you add it to `components.css`.
- Look up current dependency versions before adding or upgrading one, and pin them.

## Workflow

These rules apply to any coding agent. This project uses **simple mode**. Complex mode is kept below for reference and for projects that need a separate plan review.

Follow the table. Do not ask about a moment the table answers.

### Always

- The backlog is in GitHub Issues, one issue per small slice of behavior, in the order the issues say. An issue says what and why, an OpenSpec change in `openspec/changes/` says how, and a pull request implements it.
- Do the tasks marked (agent) in the change's `tasks.md` and stop at those marked (you). Mark an (agent) task done only when its check has passed. Never mark a (you) task done on your own.
- A pull request body links the change folder and says `Fixes #N`, or `Refs #N` if part of the issue stays open. It also says what changed in `README.md`, or that nothing needed to change.
- Every pull request updates `README.md` where the change affects what the project does, its status, or how to set it up, run or use it.
- Never rename a branch that has an open pull request: GitHub closes the pull request. Never push to `main`, never force-push, and never rewrite pushed commits.
- Create a change with `openspec new change` only when its issue is named. Build one change at a time.

### The ten moments

| # | Moment | Complex mode | Simple mode (this project) |
| --- | --- | --- | --- |
| 1 | Pick up | The developer names the issue. The agent starts a change only for an issue the developer has named, and never starts the next one on its own, even after a merge. Every change has an issue. | Same as complex. |
| 2 | Plan | The plan is written on `<change>-plan` and merged through its own pull request before any build work. | The plan is written on the change's branch. When the artifacts are done, the agent stops and waits for the developer to approve the plan in chat. It does not start the build before that. |
| 3 | Build | On `<change>-build`, created from the latest `main` after the plan pull request has merged. | On the change's own branch `<change>`, created from the latest `main`. |
| 4 | Commit | The agent commits without asking when the plan artifacts are written and after each (agent) task whose check has passed, with the task number in the message. It never commits work whose check is failing. | Same as complex. |
| 5 | Push | The agent pushes the change's branch right after each commit, without asking. If a push fails, it reports the failure and stops. | Same as complex. |
| 6 | Open PR | Normal pull requests, never drafts. The plan pull request opens once the plan is committed and pushed. The build pull request opens when every (agent) task except archive is done. On opening, the agent lists the remaining (you) tasks. | One pull request, opened when every (agent) task except archive is done. On opening, the agent lists the remaining (you) tasks. |
| 7 | QA | Every (you) task done, CI passing, and, only if the developer asked, Copilot's comments addressed. When opening the pull request, the agent asks whether it needs a Copilot review and requests one (`gh pr edit <n> --add-reviewer "@copilot"`) only on a yes. The developer reports each (you) check as passed or failed; the agent then marks it done, or fixes the problem and asks for a recheck. For the plan pull request, QA is the developer's review of the plan. | Same as complex, without a plan pull request. |
| 8 | Archive | After QA passes, the agent runs `openspec archive` on the build pull request's branch, commits, pushes, and tells the developer the pull request is ready to merge. Never archive after merging: `main` is protected, so it would need a pull request of its own. | Same as complex, on the one pull request. |
| 9 | Merge | The developer says to merge. The agent runs a squash merge that deletes the branch. First it checks that every task is done, CI is passing and any requested Copilot review is addressed; if anything is missing it says what and waits for the developer to confirm. | Same as complex. |
| 10 | After merge | The agent switches to `main`, pulls, deletes the local branch, and reports whether the deploy succeeded. `Fixes #N` closes the issue; with `Refs #N` it stays open until the developer confirms the remaining checks. The agent does not start the next change. After a plan pull request merges, it starts the same change's build on `<change>-build` without asking. | Same as complex, without the plan-merge case. |
