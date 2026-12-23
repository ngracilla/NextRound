import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// The icons the manifest and the pages name, and the size each one claims. Keep in step with vite.config.ts.
export const ICONS: Record<string, number> = {
  'icon-192.png': 192,
  'icon-512.png': 512,
  'icon-maskable-512.png': 512,
  'apple-touch-icon.png': 180,
}

/** Width and height from a PNG's header. */
function pngSize(path: string): [number, number] {
  const bytes = readFileSync(path)
  const signature = bytes.subarray(0, 8).toString('hex')
  expect(signature).toBe('89504e470d0a1a0a')
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]
}

describe('app icons', () => {
  for (const [name, size] of Object.entries(ICONS)) {
    it(`${name} exists and is ${size} by ${size} pixels`, () => {
      expect(pngSize(new URL(`../../public/${name}`, import.meta.url).pathname)).toEqual([size, size])
    })
  }
})
