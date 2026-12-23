import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { contrast, declarations, resolve } from './contrast.ts'
import { PAIRS } from './contrast-pairs.ts'

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8')

// the palette lives in the first :root block; each surface lives in its own block
const palette = declarations(css.split('/*\n  Surfaces')[0])
const hex = (name: string) => resolve(`var(${name})`, palette)

function surface(name: 'cream' | 'work' | 'rest') {
  const block = css.match(new RegExp(`\\[data-surface="${name}"\\]\\s*\\{([^}]*)\\}`))?.[1]
  if (!block) throw new Error(`no ${name} surface`)
  const vars = { ...palette, ...declarations(block) }
  const get = (n: string) => resolve(`var(${n})`, vars)
  return {
    bg: get('--nr-bg'),
    fg: get('--nr-fg'),
    numeral: get('--nr-numeral-fill'),
    stripes: [get('--nr-stripe-1'), get('--nr-stripe-2'), get('--nr-stripe-3')],
  }
}

describe('palette', () => {
  it('reads the expected colours', () => {
    expect(hex('--nr-orange')).toBe('#c2410c')
    expect(hex('--nr-teal')).toBe('#14525c')
  })
})

describe('text contrast the design relies on', () => {
  const cream = surface('cream')
  const work = surface('work')
  const rest = surface('rest')

  it('text on each surface is at least 4.5:1', () => {
    expect(contrast(cream.fg, cream.bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(work.fg, work.bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(rest.fg, rest.bg)).toBeGreaterThanOrEqual(4.5)
  })

  it('cream numerals on work and rest are at least 4.5:1', () => {
    expect(contrast(work.numeral, work.bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(rest.numeral, rest.bg)).toBeGreaterThanOrEqual(4.5)
  })

  it('orange numerals on the cream surface are at least 4.5:1', () => {
    expect(contrast(cream.numeral, cream.bg)).toBeGreaterThanOrEqual(4.5)
  })

  it('banner text is readable: brown on mustard, teal on cream, cream on brown', () => {
    expect(contrast(hex('--nr-brown'), hex('--nr-mustard'))).toBeGreaterThanOrEqual(4.5)
    expect(contrast(hex('--nr-teal'), hex('--nr-cream'))).toBeGreaterThanOrEqual(4.5)
    expect(contrast(hex('--nr-cream'), hex('--nr-brown'))).toBeGreaterThanOrEqual(4.5)
  })
})

// Orange and teal are too close in lightness (about 1.7:1) to be read against each other.
describe('orange and teal', () => {
  it('are never a stripe band on the other\'s surface', () => {
    const pairs: [string, string][] = [['work', '--nr-teal'], ['rest', '--nr-orange']]
    for (const [name, other] of pairs) expect(surface(name as 'work' | 'rest').stripes).not.toContain(hex(other))
  })
})

describe('stripes', () => {
  for (const name of ['cream', 'work', 'rest'] as const) {
    it(`every band shows against the ${name} surface`, () => {
      const s = surface(name)
      for (const band of s.stripes) expect(contrast(band, s.bg)).toBeGreaterThanOrEqual(1.5)
    })

    it(`mustard is the middle band on the ${name} surface`, () => {
      expect(surface(name).stripes[1]).toBe(hex('--nr-mustard'))
    })
  }
})

describe('the contrast pairs shown on the style guide', () => {
  for (const pair of PAIRS) {
    it(`${pair.label} is at least ${pair.min}:1`, () => {
      expect(contrast(hex(pair.fg), hex(pair.bg))).toBeGreaterThanOrEqual(pair.min)
    })
  }
})

describe('short hex colours', () => {
  it('reads #fff the same as #ffffff, since the build minifies colours', () => {
    expect(contrast('#fff', '#000')).toBeCloseTo(contrast('#ffffff', '#000000'), 5)
    expect(contrast('#fff', '#000')).toBeCloseTo(21, 1)
  })
})
