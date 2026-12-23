// WCAG relative luminance and contrast, shared by the tests and the style guide page.

function channel(value: number): number {
  const c = value / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

export function luminance(hex: string): number {
  let h = hex.replace('#', '')
  // the build minifies #ffffff to #fff
  if (h.length === 3) h = [...h].map((c) => c + c).join('')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

/** Contrast ratio between two colours, from 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Reads `--name: value;` declarations out of one CSS block. */
export function declarations(block: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const m of block.matchAll(/(--nr-[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].trim()
  return out
}

/** Resolves a value that is a hex colour or a `var(--nr-x)` reference into a hex colour. */
export function resolve(value: string, vars: Record<string, string>): string {
  let v = value
  for (let i = 0; i < 5; i++) {
    const m = v.match(/^var\((--nr-[\w-]+)\)$/)
    if (!m) break
    v = vars[m[1]] ?? v
  }
  return v
}
