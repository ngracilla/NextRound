// Makes the app icons in public/ from scripts/icon.html, using headless Chrome. Run: node scripts/make-icons.mjs
// Set CHROME to the browser's path if it is not the macOS default.
import { spawn } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const PAGE = pathToFileURL(fileURLToPath(new URL('./icon.html', import.meta.url))).href
const OUT = fileURLToPath(new URL('../public/', import.meta.url))
const PORT = 9341

// file name, size in pixels. The maskable icon is the same art: its badge is inside the safe zone.
const ICONS = [
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['icon-maskable-512.png', 512],
  ['apple-touch-icon.png', 180],
]

const profile = mkdtempSync(join(tmpdir(), 'nr-icons-'))
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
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
    new Promise((resolve) => {
      const i = ++id
      pending.set(i, resolve)
      ws.send(JSON.stringify({ id: i, method, params }))
    })

  await send('Page.navigate', { url: PAGE })
  await sleep(800)
  for (const [name, size] of ICONS) {
    // the page is 512 CSS pixels wide; the device scale factor sets the saved size
    await send('Emulation.setDeviceMetricsOverride', { width: 512, height: 512, deviceScaleFactor: size / 512, mobile: false })
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 512, height: 512, scale: 1 } })
    writeFileSync(join(OUT, name), Buffer.from(shot.result.data, 'base64'))
    console.log('wrote', name, `${size}x${size}`)
  }
  ws.close()
} finally {
  chrome.kill()
}
