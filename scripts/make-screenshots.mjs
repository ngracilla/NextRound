// Takes the landing page's pictures of the app, using headless Chrome, and saves them in src/landing-shots/.
// Build and serve the app first (npm run build && npm run preview), then run: node scripts/make-screenshots.mjs
// Pass another address of the app page as the first argument, and set CHROME if it is not the macOS default.
import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const APP = process.argv[2] ?? 'http://localhost:4173/NextRound/app.html'
const OUT = fileURLToPath(new URL('../src/landing-shots/', import.meta.url))
const PORT = 9342

// a phone-sized screen, saved at 1.5 times so the pictures stay sharp
const WIDTH = 390
const HEIGHT = 760
const SCALE = 1.5

// the sample workout: 5 s get ready, then 45 s of work and 15 s of rest, 8 times
const SETTINGS = { intervalCount: 8, intervalSec: 45, restSec: 15 }

// file name, and how many seconds after Start to take it
const SHOTS = [
  ['work', 5 + 2 * 60 + 8], // third interval
  ['rest', 5 + 2 * 60 + 45 + 4], // the rest after it
  ['done', 5 + 8 * 45 + 7 * 15 + 2],
]

const profile = mkdtempSync(join(tmpdir(), 'nr-shots-'))
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

try {
  let target
  for (let i = 0; i < 50 && !target; i++) {
    try {
      target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page')
    } catch {
      await sleep(200)
    }
  }
  if (!target) throw new Error('Chrome did not start')
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r) => (ws.onopen = r))
  let id = 0
  const pending = new Map()
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data)
    if (d.id && pending.has(d.id)) pending.get(d.id)(d)
  }
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const i = ++id
      pending.set(i, (d) => (d.error ? reject(new Error(`${method}: ${d.error.message}`)) : resolve(d.result)))
      ws.send(JSON.stringify({ id: i, method, params }))
    })
  const run = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value

  mkdirSync(OUT, { recursive: true })
  const save = async (name) => {
    await run('document.fonts.ready.then(() => true)')
    await sleep(600)
    const shot = await send('Page.captureScreenshot', { format: 'webp', quality: 85 })
    writeFileSync(join(OUT, `${name}.webp`), Buffer.from(shot.data, 'base64'))
    console.log('wrote', `${name}.webp`)
  }

  await send('Page.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: SCALE, mobile: true })
  // no wipe or confetti, so nothing is caught half way
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  // save the sample settings, and let the clock be moved forward: the app works out its screen from Date.now()
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `localStorage.setItem('nextround:settings', '${JSON.stringify(SETTINGS)}')
      const now = Date.now
      window.__skip = 0
      Date.now = () => now() + window.__skip`,
  })
  await send('Page.navigate', { url: APP })
  for (let i = 0; i < 50 && !(await run(`!!document.querySelector('.nr-btn')`)); i++) await sleep(100)

  await save('setup')
  await run(`[...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Start').click()`)
  for (const [name, seconds] of SHOTS) {
    await run(`window.__skip = ${seconds * 1000}`)
    await save(name)
  }
  ws.close()
} finally {
  chrome.kill()
}
