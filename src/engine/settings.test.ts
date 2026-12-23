import { describe, expect, it } from 'vitest'
import { LIMITS, STARTER, formatLength, isValid, step, totalSeconds, type Settings } from './settings.ts'

const s = (intervalCount: number, intervalSec: number, restSec: number): Settings => ({
  intervalCount,
  intervalSec,
  restSec,
})

describe('total workout time', () => {
  it('is 7:45 for 8 intervals of 45 seconds with 15 seconds of rest', () => {
    expect(formatLength(totalSeconds(s(8, 45, 15)))).toBe('7:45')
  })

  it('is 0:45 for one interval, because no rest follows the last one', () => {
    expect(formatLength(totalSeconds(s(1, 45, 15)))).toBe('0:45')
  })

  it('has no rest at all when rest is zero', () => {
    expect(totalSeconds(s(4, 30, 0))).toBe(120)
  })

  it('shows the longest workout in minutes and seconds', () => {
    // 99 intervals and 98 rests of 59:55
    expect(formatLength(totalSeconds(s(99, 3595, 3595)))).toBe('11803:35')
  })

  it('starts from the starter values at 7:45', () => {
    expect(formatLength(totalSeconds(STARTER))).toBe('7:45')
  })
})

describe('length as minutes and seconds', () => {
  it('shows 95 seconds as 1:35', () => expect(formatLength(95)).toBe('1:35'))
  it('shows 45 seconds as 0:45', () => expect(formatLength(45)).toBe('0:45'))
  it('shows the top of the range as 59:55', () => expect(formatLength(LIMITS.intervalSec.max)).toBe('59:55'))
})

describe('steppers', () => {
  it('step the count by 1', () => {
    expect(step(s(8, 45, 15), 'intervalCount', 1).intervalCount).toBe(9)
    expect(step(s(8, 45, 15), 'intervalCount', -1).intervalCount).toBe(7)
  })

  it('step lengths by 5 seconds', () => {
    expect(formatLength(step(s(8, 45, 15), 'intervalSec', 1).intervalSec)).toBe('0:50')
    expect(step(s(8, 45, 15), 'restSec', -1).restSec).toBe(10)
  })

  it('change only the one field', () => {
    expect(step(s(8, 45, 15), 'restSec', 1)).toEqual(s(8, 45, 20))
  })

  it('stop at the bottom of every range', () => {
    expect(step(s(1, 5, 0), 'intervalCount', -1)).toEqual(s(1, 5, 0))
    expect(step(s(1, 5, 0), 'intervalSec', -1)).toEqual(s(1, 5, 0))
    expect(step(s(1, 5, 0), 'restSec', -1)).toEqual(s(1, 5, 0))
  })

  it('stop at the top of every range', () => {
    const top = s(99, 3595, 3595)
    for (const field of ['intervalCount', 'intervalSec', 'restSec'] as const) {
      expect(step(top, field, 1)).toEqual(top)
    }
  })

  it('reach both edges from the starter values and stay valid on the way', () => {
    let value = STARTER
    for (let i = 0; i < 2000; i++) {
      value = step(step(step(value, 'intervalCount', -1), 'intervalSec', -1), 'restSec', -1)
      expect(isValid(value)).toBe(true)
    }
    expect(value).toEqual(s(1, 5, 0))
    for (let i = 0; i < 2000; i++) {
      value = step(step(step(value, 'intervalCount', 1), 'intervalSec', 1), 'restSec', 1)
      expect(isValid(value)).toBe(true)
    }
    expect(value).toEqual(s(99, 3595, 3595))
  })
})

describe('isValid', () => {
  it('accepts the starter values and both ends of every range', () => {
    expect(isValid(STARTER)).toBe(true)
    expect(isValid(s(1, 5, 0))).toBe(true)
    expect(isValid(s(99, 3595, 3595))).toBe(true)
  })

  it('accepts zero rest', () => expect(isValid(s(8, 45, 0))).toBe(true))

  it('rejects values out of range', () => {
    expect(isValid(s(0, 45, 15))).toBe(false)
    expect(isValid(s(100, 45, 15))).toBe(false)
    expect(isValid(s(8, 0, 15))).toBe(false)
    expect(isValid(s(8, 3600, 15))).toBe(false)
    expect(isValid(s(8, 45, -1))).toBe(false)
    expect(isValid(s(8, 45, 3600))).toBe(false)
  })

  it('rejects values that are not whole numbers', () => {
    expect(isValid(s(8.5, 45, 15))).toBe(false)
    expect(isValid(s(8, Number.NaN, 15))).toBe(false)
    expect(isValid(s(8, 45, Infinity))).toBe(false)
  })

  it('rejects anything that is not a full record', () => {
    expect(isValid(null)).toBe(false)
    expect(isValid('8')).toBe(false)
    expect(isValid({})).toBe(false)
    expect(isValid({ intervalCount: 8, intervalSec: 45 })).toBe(false)
    expect(isValid({ intervalCount: '8', intervalSec: 45, restSec: 15 })).toBe(false)
  })
})
