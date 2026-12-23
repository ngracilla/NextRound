# NextRound

Web application for running a workout of timed intervals with rest between them. Changes are planned with OpenSpec in `openspec/`.

## Commands, layout and conventions

Not set yet. The stack is not chosen: add these sections when `design.md` records the choice.

## Workflow

These rules apply to any coding agent.

- The backlog is in GitHub Issues. An issue says what and why, an OpenSpec change in `openspec/changes/` says how, and a pull request implements it.
- Do the tasks marked (agent) in the change's `tasks.md` and stop at those marked (you). Mark a task done only when its check has passed.
- Commit or push only when asked. Work on a branch: `main` takes changes only through pull requests.
- A change takes one pull request, from a branch named after the change, such as `add-fitness-timer`. It holds the planning artifacts and the code together. Never rename a branch that has an open pull request: GitHub closes the pull request.
- A pull request body links the change folder and says `Fixes #N`, or `Refs #N` if part of the issue stays open.
- Every pull request updates `README.md` where the change affects what the project does, its status, or how to set it up, run or use it. If nothing in the README needs to change, the pull request body says so.
- The last (agent) task in `tasks.md` is to run `openspec archive`, after the (you) checks pass and before merging. Never archive after merging.
- Merging is the developer's decision: merge only when asked.
