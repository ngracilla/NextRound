import { describe, expect, it } from 'vitest'
import { formatClock } from './clock.ts'

describe('formatClock', () => {
  it('formats the total of 8 x 45s with 15s rest as 7:45', () => {
    expect(formatClock(8 * 45 + 7 * 15)).toBe('7:45')
  })

  it('pads seconds and never goes below zero', () => {
    expect(formatClock(5)).toBe('0:05')
    expect(formatClock(-3)).toBe('0:00')
  })
})
