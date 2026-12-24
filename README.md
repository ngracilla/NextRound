# NextRound

An easy workout timer designed for your phone. Set how many intervals, how long each one is and how much rest you want, then press Start. Your latest settings are remembered for next time.

**[Get the app](https://ngracilla.github.io/NextRound/)** · [Open it in your browser](https://ngracilla.github.io/NextRound/app.html)

<p>
  <img src="src/landing-shots/setup.webp" width="200" alt="The setup screen" />
  <img src="src/landing-shots/work.webp" width="200" alt="The work screen" />
  <img src="src/landing-shots/rest.webp" width="200" alt="The rest screen" />
  <img src="src/landing-shots/done.webp" width="200" alt="The done screen" />
</p>

## What it does

- A 5-second get-ready countdown, then work intervals with a rest between each, then your total workout time.
- A big countdown, with Pause, Resume and Stop on screen throughout.
- Clear visual changes between work and rest, a visual tick in the last three seconds of each interval, and confetti when you finish. The motion stops when your system asks for reduced motion.
- Installs from the browser on Android, iPhone, iPad and desktop Chrome or Edge.

## Status

Version 1 launched; still in development. The timer works on iPhone and Android, with these gaps:

| Not yet | What it means for now | Issue |
| --- | --- | --- |
| Keeping the screen awake | Stop your phone from locking during a workout. A locked screen will not be supported. | [#8](https://github.com/ngracilla/NextRound/issues/8) |
| Offline use | Offline running has not been checked. | [#9](https://github.com/ngracilla/NextRound/issues/9) |
| Confirming Stop | One press ends the workout. | [#20](https://github.com/ngracilla/NextRound/issues/20) |
| Sound | Workouts are silent. | [#17](https://github.com/ngracilla/NextRound/issues/17) |

Everything else planned is in [GitHub Issues](https://github.com/ngracilla/NextRound/issues).

## Run it locally

You need Node.js (CI uses version 26) and npm.

    npm ci
    npm run dev       # dev server
    npm test          # unit tests
    npm run build     # type-check, then build into dist/
    npm run preview   # serve the build

`npm run preview` serves three pages:

| Page | Address |
| --- | --- |
| Landing page | http://localhost:4173/NextRound/ |
| App | http://localhost:4173/NextRound/app.html |
| Style guide ([live](https://ngracilla.github.io/NextRound/style-guide.html)) | http://localhost:4173/NextRound/style-guide.html |

To retake the pictures of the app after a screen changes, run `npm run build` and `npm run preview`, then in a second terminal (Chrome required):

    node scripts/make-screenshots.mjs

## How it is built

Preact, TypeScript and Vite. Pushes to `main` are tested, built and deployed to GitHub Pages. A phone can only install the app from the live site, because browsers only offer installing over HTTPS (or on `localhost`).

Changes are planned with [OpenSpec](https://github.com/Fission-AI/OpenSpec) in `openspec/`: an issue says what and why, an OpenSpec change says how, and a pull request implements it. The rules for people and coding agents are in [AGENTS.md](AGENTS.md). The original plan is in [docs/fitness-timer-handover.md](docs/fitness-timer-handover.md).

## License

[MIT](LICENSE)
