import './styles/index.css'
import { installState, isIos, type InstallFacts, type InstallState } from './install/state.ts'

/** Chrome and Edge send this when they can install the app. It is not in TypeScript's DOM types. */
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

/** How long to wait for the browser to say it can install before saying it cannot. */
const WAIT_MS = 2000

const button = document.getElementById('install') as HTMLButtonElement
const note = document.getElementById('install-note') as HTMLElement
const steps = document.getElementById('ios-steps') as HTMLElement
const link = document.getElementById('open-app') as HTMLAnchorElement

const facts: InstallFacts = {
  standalone: window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true,
  justInstalled: false,
  ios: isIos(navigator.userAgent, navigator.platform, navigator.maxTouchPoints),
  promptAvailable: false,
  waitOver: false,
}
let held: BeforeInstallPromptEvent | null = null
let dismissed = false
let stepsShown = false

const NOTES: Record<InstallState, string> = {
  checking: 'Checking whether your browser can install it…',
  ready: 'Adds NextRound to your home screen or desktop.',
  ios: 'On iPhone and iPad, install from the browser menu.',
  installed: 'NextRound is installed. Open it from your home screen or desktop.',
  unavailable: "This browser can't install the app, but you can still use it in the browser.",
}

function render() {
  const state = installState(facts)
  button.hidden = state === 'installed'
  button.disabled = state === 'checking' || state === 'unavailable'
  steps.hidden = !(state === 'ios' && stepsShown)
  link.textContent = state === 'installed' ? 'Open the app' : 'Open in your browser'
  // a prompt that was dismissed cannot be reused, so say so rather than "cannot install"
  note.textContent = state === 'unavailable' && dismissed ? 'Install cancelled. You can install later from your browser\u2019s menu, or use it here.' : NOTES[state]
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault() // keep the prompt for the button
  held = event as BeforeInstallPromptEvent
  facts.promptAvailable = true
  render()
})

window.addEventListener('appinstalled', () => {
  facts.justInstalled = true
  render()
})

button.addEventListener('click', async () => {
  const state = installState(facts)
  if (state === 'ios') {
    stepsShown = true
    render()
  } else if (state === 'ready' && held) {
    const prompt = held
    held = null // an install prompt can be used once
    facts.promptAvailable = false
    await prompt.prompt()
    const { outcome } = await prompt.userChoice
    dismissed = outcome === 'dismissed'
    // the `appinstalled` event follows, but there is no need to show "checking" until it does
    if (outcome === 'accepted') facts.justInstalled = true
    render()
  }
})

window.setTimeout(() => {
  facts.waitOver = true
  render()
}, WAIT_MS)

render()
