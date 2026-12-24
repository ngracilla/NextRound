# NextRound

A web app for running a workout of timed intervals with rest between them. Set the number of intervals, the interval length and the rest length once, and every later launch opens ready to start with your latest settings.

It will be an installable, offline-capable web app (PWA) for Android and iOS, with visual cues at each phase change (sound comes in a later phase). The screen stays on while a workout runs, so keep the phone in view: a locked screen is not supported.

## Status

Early development. The project builds, tests and deploys, and the look and feel is built as a shared stylesheet, and the setup screen works: set the number of intervals, the length of each and the rest with the − and + buttons (holding a button repeats), see the total workout time, and your latest settings are remembered in the browser. Start runs the workout: a 5-second get-ready countdown, then each work interval with a rest between, then a done screen with the total workout time. Pause (it becomes Resume) and Stop are on screen the whole time. Phase changes are marked with a stripe wipe and a banner that drops in, the last three seconds of every interval tick, and the done screen celebrates with confetti and a counting-up total (all of it stops when your system asks for reduced motion). The workout is silent for now, and the screen does not yet stay awake by itself, so keep the phone in view. The site root, https://ngracilla.github.io/NextRound/, is a landing page that says what the app is for, shows four captioned screens of it (setup, work, rest and done) above an Install button, with a footer linking to its maker: the button opens the browser's install prompt on Android and in desktop Chrome and Edge, and shows the Add to Home Screen steps on iPhone and iPad. The app itself is at https://ngracilla.github.io/NextRound/app.html, and an installed app opens there. The [style guide](https://ngracilla.github.io/NextRound/style-guide.html) shows the palette, type and every component. The plan is in [docs/fitness-timer-handover.md](docs/fitness-timer-handover.md), and the next steps are tracked in GitHub Issues.

## Run it

You need Node.js and npm.

    npm ci
    npm run dev       # dev server
    npm test          # unit tests
    npm run build     # production build in dist/
    npm run preview   # serve the build at http://localhost:4173/NextRound/ (the app is at /NextRound/app.html, the style guide at /NextRound/style-guide.html)

To retake the landing page's pictures after a screen changes, run `npm run build` and `npm run preview`, then in a second terminal (Chrome required):

    node scripts/make-screenshots.mjs

The app is built with Preact, TypeScript and Vite, and is deployed from `main` to GitHub Pages at https://ngracilla.github.io/NextRound/. A phone can only install the app from that live site, because browsers only offer installing over HTTPS (or on `localhost`).

## How we work

Changes are planned with [OpenSpec](https://github.com/Fission-AI/OpenSpec) in `openspec/`. An issue says what and why, an OpenSpec change says how, and one pull request implements it. The rules for people and coding agents are in [AGENTS.md](AGENTS.md).

## License

[MIT](LICENSE)
