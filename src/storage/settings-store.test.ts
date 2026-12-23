import { describe, expect, it } from 'vitest'
import { SETTINGS_KEY, loadSettings, saveSettings, type Store } from './settings-store.ts'

function fakeStore(initial: Record<string, string> = {}): Store & { data: Record<string, string> } {
  const data = { ...initial }
  return {
    data,
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = value
    },
  }
}

const blocked: Store = {
  getItem: () => {
    throw new DOMException('denied', 'SecurityError')
  },
  setItem: () => {
    throw new DOMException('denied', 'SecurityError')
  },
}

const eight = { intervalCount: 8, intervalSec: 45, restSec: 15 }

describe('saved settings', () => {
  it('uses the nextround: prefix', () => {
    expect(SETTINGS_KEY.startsWith('nextround:')).toBe(true)
  })

  it('come back on a return visit', () => {
    const store = fakeStore()
    saveSettings(eight, store)
    expect(loadSettings(store)).toEqual(eight)
  })

  it('show the new count after it is changed to 10 and the app reopens', () => {
    const store = fakeStore()
    saveSettings(eight, store)
    saveSettings({ ...eight, intervalCount: 10 }, store)
    expect(loadSettings(store)?.intervalCount).toBe(10)
  })

  it('are one record of three fields', () => {
    const store = fakeStore()
    saveSettings(eight, store)
    expect(JSON.parse(store.data[SETTINGS_KEY])).toEqual({ intervalCount: 8, intervalSec: 45, restSec: 15 })
  })

  it('keep zero rest', () => {
    const store = fakeStore()
    saveSettings({ ...eight, restSec: 0 }, store)
    expect(loadSettings(store)?.restSec).toBe(0)
  })
})

describe('missing or unreadable settings', () => {
  it('load as null when nothing is saved, as after clearing site data', () => {
    expect(loadSettings(fakeStore())).toBeNull()
  })

  it('load as null when the record is not JSON', () => {
    expect(loadSettings(fakeStore({ [SETTINGS_KEY]: '{not json' }))).toBeNull()
  })

  it('load as null when the values are out of range', () => {
    const bad = JSON.stringify({ intervalCount: 0, intervalSec: 45, restSec: 15 })
    expect(loadSettings(fakeStore({ [SETTINGS_KEY]: bad }))).toBeNull()
  })

  it('load as null when a field is missing or the wrong type', () => {
    expect(loadSettings(fakeStore({ [SETTINGS_KEY]: JSON.stringify({ intervalCount: 8 }) }))).toBeNull()
    expect(loadSettings(fakeStore({ [SETTINGS_KEY]: '"8"' }))).toBeNull()
    expect(loadSettings(fakeStore({ [SETTINGS_KEY]: 'null' }))).toBeNull()
  })

  it('drop unknown extra fields', () => {
    const extra = JSON.stringify({ ...eight, note: 'x' })
    expect(loadSettings(fakeStore({ [SETTINGS_KEY]: extra }))).toEqual(eight)
  })
})

describe('storage that is unavailable', () => {
  it('loads as null without throwing', () => {
    expect(loadSettings(blocked)).toBeNull()
    expect(loadSettings(undefined)).toBeNull()
  })

  it('saves nothing and says so, without throwing', () => {
    expect(saveSettings(eight, blocked)).toBe(false)
    expect(saveSettings(eight, undefined)).toBe(false)
  })
})

describe('saving', () => {
  it('refuses settings that are out of range', () => {
    const store = fakeStore()
    expect(saveSettings({ ...eight, intervalCount: 0 }, store)).toBe(false)
    expect(store.data[SETTINGS_KEY]).toBeUndefined()
  })
})
