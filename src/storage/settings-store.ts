import { isValid, type Settings } from '../engine/index.ts'

/** Shared with the account's other GitHub Pages sites, so the key carries the app prefix. */
export const SETTINGS_KEY = 'nextround:settings'

/** The part of `Storage` this file uses, so tests can pass a fake. */
export type Store = Pick<Storage, 'getItem' | 'setItem'>

/** The browser's local storage, or undefined when the browser refuses access to it. */
export function browserStore(): Store | undefined {
  try {
    return window.localStorage
  } catch {
    return undefined
  }
}

/**
 * Reads the saved settings. Returns null when nothing is saved, when the record is
 * not valid JSON, when it holds out-of-range values, or when storage is unavailable.
 */
export function loadSettings(store: Store | undefined = browserStore()): Settings | null {
  if (!store) return null
  try {
    const raw = store.getItem(SETTINGS_KEY)
    if (raw === null) return null
    const parsed: unknown = JSON.parse(raw)
    if (!isValid(parsed)) return null
    return { intervalCount: parsed.intervalCount, intervalSec: parsed.intervalSec, restSec: parsed.restSec }
  } catch {
    return null
  }
}

/** Saves the settings. Returns false, and does not throw, when storage is unavailable or full. */
export function saveSettings(settings: Settings, store: Store | undefined = browserStore()): boolean {
  if (!store || !isValid(settings)) return false
  try {
    store.setItem(
      SETTINGS_KEY,
      JSON.stringify({
        intervalCount: settings.intervalCount,
        intervalSec: settings.intervalSec,
        restSec: settings.restSec,
      }),
    )
    return true
  } catch {
    return false
  }
}
