/** What the Install button should offer. */
export type InstallState =
  /** Waiting to hear whether the browser can install. */
  | 'checking'
  /** The browser has offered an install prompt: the button opens it. */
  | 'ready'
  /** iPhone or iPad, which have no install prompt: the button shows the Add to Home Screen steps. */
  | 'ios'
  /** Already open as an installed app, or installed just now. */
  | 'installed'
  /** The browser does not offer installing, and this is not iOS. */
  | 'unavailable'

/** What the page knows. `src/landing.ts` gathers these and passes them in. */
export interface InstallFacts {
  /** Running as an installed app (display mode standalone, or iOS's `navigator.standalone`). */
  standalone: boolean
  /** The `appinstalled` event has fired on this page. */
  justInstalled: boolean
  ios: boolean
  /** A `beforeinstallprompt` event has arrived and is held. */
  promptAvailable: boolean
  /** The wait for that event has passed without one. */
  waitOver: boolean
}

export function installState(f: InstallFacts): InstallState {
  if (f.standalone || f.justInstalled) return 'installed'
  if (f.ios) return 'ios'
  if (f.promptAvailable) return 'ready'
  return f.waitOver ? 'unavailable' : 'checking'
}

/** iPhone, iPod and iPad, including iPads that report themselves as a Mac. */
export function isIos(userAgent: string, platform: string, maxTouchPoints: number): boolean {
  if (/iPhone|iPad|iPod/.test(userAgent)) return true
  return platform === 'MacIntel' && maxTouchPoints > 1
}
