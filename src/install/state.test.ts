import { describe, expect, it } from 'vitest'
import { installState, isIos, type InstallFacts } from './state.ts'

const none: InstallFacts = { standalone: false, justInstalled: false, ios: false, promptAvailable: false, waitOver: false }
const facts = (f: Partial<InstallFacts>): InstallFacts => ({ ...none, ...f })

describe('install state', () => {
  it('is ready when the browser offers an install prompt', () => {
    expect(installState(facts({ promptAvailable: true }))).toBe('ready')
  })

  it('is still ready if the wait ran out before the prompt arrived', () => {
    expect(installState(facts({ promptAvailable: true, waitOver: true }))).toBe('ready')
  })

  it('is ios on an iPhone or iPad, with or without a prompt', () => {
    expect(installState(facts({ ios: true }))).toBe('ios')
    expect(installState(facts({ ios: true, waitOver: true }))).toBe('ios')
    expect(installState(facts({ ios: true, promptAvailable: true }))).toBe('ios')
  })

  it('is installed when running as an installed app, even on iOS', () => {
    expect(installState(facts({ standalone: true }))).toBe('installed')
    expect(installState(facts({ standalone: true, ios: true }))).toBe('installed')
  })

  it('is installed once the app has just been installed', () => {
    expect(installState(facts({ justInstalled: true, promptAvailable: true }))).toBe('installed')
  })

  it('is checking until the wait is over, so a capable browser never shows an error', () => {
    expect(installState(none)).toBe('checking')
  })

  it('is unavailable when the wait is over and there is no prompt and no iOS', () => {
    expect(installState(facts({ waitOver: true }))).toBe('unavailable')
  })
})

describe('iOS detection', () => {
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
  const ipad = 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
  const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15'
  const android = 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36'

  it('recognises an iPhone and an iPad', () => {
    expect(isIos(iphone, 'iPhone', 5)).toBe(true)
    expect(isIos(ipad, 'iPad', 5)).toBe(true)
  })

  it('recognises an iPad that reports itself as a Mac, by its touch screen', () => {
    expect(isIos(mac, 'MacIntel', 5)).toBe(true)
  })

  it('does not take a real Mac or an Android phone for iOS', () => {
    expect(isIos(mac, 'MacIntel', 0)).toBe(false)
    expect(isIos(android, 'Linux armv8l', 5)).toBe(false)
  })
})
