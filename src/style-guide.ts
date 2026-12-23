import './styles/index.css'
import './style-guide.css'
import { PAIRS } from './styles/contrast-pairs'
import { contrast } from './styles/contrast'
import { digitsHtml } from './styles/digits'

const root = getComputedStyle(document.documentElement)
const token = (name: string) => root.getPropertyValue(name).trim()
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T

// ---------- palette ----------
const PALETTE: [string, string][] = [
  ['--nr-orange', 'Work screen, numerals on cream'],
  ['--nr-teal', 'Rest screen, REST banner text'],
  ['--nr-cream', 'Setup, lead-in and done screens; numerals'],
  ['--nr-mustard', 'WORK banner, progress, middle stripe'],
  ['--nr-tangerine', 'Rest-screen stripe'],
  ['--nr-brown', 'Outlines, hard shadows, dark text'],
  ['--nr-white', 'Text on work and rest'],
]

$('swatches').innerHTML = PALETTE.map(
  ([name, role]) => `
  <div class="sg-swatch">
    <div class="sg-swatch__chip" style="background: var(${name})"></div>
    <div class="sg-swatch__text">
      <span class="sg-swatch__name">${name}</span>
      <span class="sg-swatch__hex">${token(name)}</span>
      <span class="sg-swatch__role">${role}</span>
    </div>
  </div>`,
).join('')

// ---------- contrast ----------
const rows = PAIRS.map((p) => {
  const fg = token(p.fg)
  const bg = token(p.bg)
  const ratio = contrast(fg, bg)
  const ok = ratio >= p.min
  return `
  <tr data-ratio="${ratio.toFixed(2)}">
    <td>${p.label}</td>
    <td><span class="sg-sample" style="color: ${fg}; background: ${bg}">Aa 0:45</span></td>
    <td>${ratio.toFixed(2)}:1</td>
    <td>${p.min}:1</td>
    <td class="${ok ? 'sg-pass' : 'sg-fail'}">${ok ? 'Pass' : 'Fail'}</td>
  </tr>`
}).join('')
$('contrast').innerHTML = `
  <thead><tr><th>Pair</th><th>Sample</th><th>Ratio</th><th>Needs</th><th></th></tr></thead>
  <tbody>${rows}</tbody>`

// ---------- type scale ----------
const SCALE: [string, string, string][] = [
  ['--nr-text-caption', 'Caption', 'var(--nr-font-text)'],
  ['--nr-text-small', 'Small utility text', 'var(--nr-font-text)'],
  ['--nr-text-body', 'Body text', 'var(--nr-font-text)'],
  ['--nr-text-question', 'How many intervals?', 'var(--nr-font-display)'],
  ['--nr-text-banner', 'WORK', 'var(--nr-font-display)'],
  ['--nr-text-up-next', 'Interval 4', 'var(--nr-font-numeral)'],
  ['--nr-text-wordmark', 'NEXTROUND', 'var(--nr-font-numeral)'],
  ['--nr-text-cheer', 'GREAT JOB', 'var(--nr-font-numeral)'],
]
$('scale').innerHTML = `
  <thead><tr><th>Token</th><th>Value</th><th>Sample</th></tr></thead>
  <tbody>${SCALE.map(
    ([name, text, font]) => `
    <tr><td>${name}</td><td><code>${token(name)}</code></td>
    <td style="font-family: ${font}; font-size: min(var(${name}), 56px); ${font.includes('numeral') ? 'font-weight: 700;' : ''}">${text}</td></tr>`,
  ).join('')}
    <tr><td>--nr-numeral-count</td><td><code>${token('--nr-numeral-count')}</code></td><td>Running countdown</td></tr>
    <tr><td>--nr-numeral-total</td><td><code>${token('--nr-numeral-total')}</code></td><td>Total workout time</td></tr>
  </tbody>`

// ---------- surfaces ----------
$('surface-list').innerHTML = ['cream', 'work', 'rest']
  .map(
    (s) => `
  <div class="sg-surface" data-surface="${s}">
    <div class="nr-stripes"></div>
    <div class="sg-surface__body">
      <span class="sg-surface__name">${s}</span>
      <span class="sg-surface__tokens">data-surface="${s}"</span>
    </div>
    <div class="nr-stripes" style="transform: scaleY(-1)"></div>
  </div>`,
  )
  .join('')

// ---------- digit cells ----------
$('oswald-digits').innerHTML = digitsHtml('0123456789')
document.querySelectorAll<HTMLElement>('[data-digits]').forEach((el) => {
  el.innerHTML = digitsHtml(el.dataset.digits ?? '')
})

// ---------- motion demos ----------
const veilPage = $('veil-demo')
const veilToggle = $('veil-toggle')
veilToggle.addEventListener('click', () => {
  const paused = veilPage.dataset.paused !== 'true'
  veilPage.dataset.paused = String(paused)
  veilToggle.textContent = paused ? 'Resume' : 'Pause'
})

const wipePage = $('wipe-demo')
const wipeFrame = $('wipe-frame')
const wipeBanner = $('wipe-banner')
let wipeBusy = false
const WIPES = {
  rest: { color: 'var(--nr-teal)', stripes: ['var(--nr-cream)', 'var(--nr-mustard)', 'var(--nr-tangerine)'] },
  work: { color: 'var(--nr-orange)', stripes: ['var(--nr-cream)', 'var(--nr-mustard)', 'var(--nr-brown)'] },
} as const

function setSurface(next: 'work' | 'rest') {
  wipePage.dataset.surface = next
  wipeBanner.className = `nr-banner nr-banner--${next}`
  wipeBanner.textContent = next === 'work' ? 'Work' : 'Rest'
}

function wipeTo(next: 'work' | 'rest') {
  return new Promise<void>((done) => {
    const w = WIPES[next]
    const wipe = document.createElement('div')
    wipe.className = 'nr-wipe'
    wipe.style.setProperty('--nr-wipe-color', w.color)
    w.stripes.forEach((c, i) => wipe.style.setProperty(`--nr-wipe-${i + 1}`, c))
    wipe.innerHTML = '<div class="nr-wipe__stripes"></div>'
    wipeFrame.append(wipe)
    // the wipe takes --nr-wipe-ms; with reduced motion there is no animation, so this just swaps
    setTimeout(() => {
      setSurface(next)
      wipe.classList.add('nr-wipe--out')
      setTimeout(() => {
        wipe.remove()
        done()
      }, 160)
    }, 420)
  })
}

$('wipe-go').addEventListener('click', async () => {
  if (wipeBusy) return
  wipeBusy = true
  const from = wipePage.dataset.surface
  await wipeTo(from === 'work' ? 'rest' : 'work')
  await new Promise((r) => setTimeout(r, 700))
  await wipeTo(from === 'work' ? 'work' : 'rest')
  wipeBusy = false
})

$('enter-go').addEventListener('click', () => {
  wipeBanner.classList.remove('nr-enter')
  void wipeBanner.offsetWidth
  wipeBanner.classList.add('nr-enter')
})

// ---------- confetti ----------
const CONFETTI = ['--nr-orange', '--nr-mustard', '--nr-teal', '--nr-tangerine', '--nr-brown']
$('confetti').innerHTML = Array.from({ length: 28 }, (_, i) => {
  const size = 8 + ((i * 7) % 9)
  const round = i % 3 === 0 ? 'border-radius: 50%;' : ''
  return `<i class="nr-confetti" style="left: ${(i * 37) % 100}%; width: ${size}px; height: ${Math.round(size * 1.5)}px; background: var(${CONFETTI[i % CONFETTI.length]}); ${round} animation-duration: ${3.2 + (i % 5) * 0.7}s; animation-delay: -${(i % 7) * 0.6}s"></i>`
}).join('')
