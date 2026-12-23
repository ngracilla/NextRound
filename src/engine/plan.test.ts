import { describe, expect, it } from 'vitest'
import { LEAD_IN_SEC, at, buildPlan, isFinalCountdown, type Moment } from './plan.ts'
import type { Settings } from './settings.ts'

const s = (intervalCount: number, intervalSec: number, restSec: number): Settings => ({ intervalCount, intervalSec, restSec })
const sec = (n: number) => n * 1000

function running(m: Moment) {
  if (m.done) throw new Error('expected a running moment')
  return m
}

/** The sequence of phases as short labels, for example "lead work1 rest1 work2". */
const labels = (settings: Settings) =>
  buildPlan(settings)
    .phases.map((p) => (p.kind === 'lead' ? 'lead' : `${p.kind}${p.n}`))
    .join(' ')

describe('phase sequence', () => {
  it('runs lead-in, interval, rest, interval, rest, interval for three intervals', () => {
    expect(labels(s(3, 30, 10))).toBe('lead work1 rest1 work2 rest2 work3')
  })

  it('leaves out the rest phases when rest is zero', () => {
    expect(labels(s(3, 30, 0))).toBe('lead work1 work2 work3')
  })

  it('has just the lead-in and one interval for a single interval, with no rest after it', () => {
    expect(labels(s(1, 45, 15))).toBe('lead work1')
  })

  it('has a lead-in of 5 seconds and the right phase lengths', () => {
    const plan = buildPlan(s(2, 30, 10))
    expect(LEAD_IN_SEC).toBe(5)
    expect(plan.phases.map((p) => p.sec)).toEqual([5, 30, 10, 30])
    expect(plan.totalMs).toBe(sec(75))
  })
})

describe('the lead-in', () => {
  const plan = buildPlan(s(8, 45, 15))

  it('counts 5, 4, 3, 2, 1', () => {
    const shown = [0, 1, 2, 3, 4].map((t) => running(at(plan, sec(t))).remainingSec)
    expect(shown).toEqual([5, 4, 3, 2, 1])
  })

  it('shows 5 until a full second has passed', () => {
    expect(running(at(plan, 0)).remainingSec).toBe(5)
    expect(running(at(plan, 999)).remainingSec).toBe(5)
    expect(running(at(plan, 1000)).remainingSec).toBe(4)
  })

  it('says the next phase is interval 1', () => {
    expect(running(at(plan, sec(2))).nextUp).toEqual({ kind: 'work', n: 1 })
  })

  it('then starts work interval 1 at its full length', () => {
    const m = running(at(plan, sec(5)))
    expect(m.phase).toMatchObject({ kind: 'work', n: 1 })
    expect(m.remainingSec).toBe(45)
  })
})

describe('work and rest countdown', () => {
  const plan = buildPlan(s(8, 45, 15))

  it('reads 45 at the start of an interval and 44 a second later', () => {
    expect(running(at(plan, sec(5))).remainingSec).toBe(45)
    expect(running(at(plan, sec(6))).remainingSec).toBe(44)
  })

  it('reads 1 until the last moment of an interval, then the next phase starts', () => {
    const end = sec(5 + 45)
    expect(running(at(plan, end - 1)).remainingSec).toBe(1)
    const after = running(at(plan, end))
    expect(after.phase).toMatchObject({ kind: 'rest', n: 1 })
    expect(after.remainingSec).toBe(15)
  })

  it('moves from rest to the next interval at its full length', () => {
    const m = running(at(plan, sec(5 + 45 + 15)))
    expect(m.phase).toMatchObject({ kind: 'work', n: 2 })
    expect(m.remainingSec).toBe(45)
  })

  it('reports how far through the phase it is', () => {
    expect(running(at(plan, sec(5))).progress).toBe(0)
    expect(running(at(plan, sec(5) + 22500)).progress).toBeCloseTo(0.5, 5)
  })

  it('treats a time before the start as the start', () => {
    expect(running(at(plan, -500)).remainingSec).toBe(5)
  })
})

describe('position label', () => {
  const plan = buildPlan(s(5, 30, 10))
  const startOf = (label: string) => {
    let t = 0
    for (const p of plan.phases) {
      if ((p.kind === 'lead' ? 'lead' : `${p.kind}${p.n}`) === label) return sec(t)
      t += p.sec
    }
    throw new Error(label)
  }

  it('is "Interval 3 of 5" in the third work interval', () => {
    const m = running(at(plan, startOf('work3')))
    expect(m.phase).toMatchObject({ kind: 'work', n: 3 })
    expect(m.of).toBe(5)
  })

  it('is "Rest 3 of 4" in the third rest', () => {
    const m = running(at(plan, startOf('rest3')))
    expect(m.phase).toMatchObject({ kind: 'rest', n: 3 })
    expect(m.of).toBe(4)
  })
})

describe('next-up', () => {
  const withRest = buildPlan(s(5, 30, 10))
  const noRest = buildPlan(s(5, 30, 0))
  const nextDuring = (plan: ReturnType<typeof buildPlan>, kind: string, n: number) => {
    let t = 0
    for (const p of plan.phases) {
      if (p.kind === kind && p.n === n) return running(at(plan, sec(t))).nextUp
      t += p.sec
    }
    throw new Error(`${kind}${n}`)
  }

  it('is Rest 2 during work interval 2', () => expect(nextDuring(withRest, 'work', 2)).toEqual({ kind: 'rest', n: 2 }))
  it('is Interval 3 during work interval 2 when rest is zero', () => expect(nextDuring(noRest, 'work', 2)).toEqual({ kind: 'work', n: 3 }))
  it('is Interval 3 during rest 2', () => expect(nextDuring(withRest, 'rest', 2)).toEqual({ kind: 'work', n: 3 }))
  it('is finish during the final interval', () => expect(nextDuring(withRest, 'work', 5)).toEqual({ kind: 'finish' }))
  it('is finish during a single interval', () => expect(nextDuring(buildPlan(s(1, 30, 10)), 'work', 1)).toEqual({ kind: 'finish' }))
})

describe('the end', () => {
  const plan = buildPlan(s(3, 30, 10))

  it('is not done one millisecond before the end', () => {
    expect(running(at(plan, plan.totalMs - 1)).remainingSec).toBe(1)
  })

  it('is done at the end and any time after', () => {
    expect(at(plan, plan.totalMs).done).toBe(true)
    expect(at(plan, plan.totalMs + sec(3600)).done).toBe(true)
  })
})

describe('final countdown', () => {
  const plan = buildPlan(s(8, 45, 15))
  const ticks = (t: number) => isFinalCountdown(at(plan, t))

  it('does not tick in the lead-in', () => {
    for (const t of [0, 1000, 2000, 3000, 4000]) expect(ticks(t)).toBe(false)
  })

  it('does not tick at 45 down to 4 in a 45-second interval', () => {
    for (let left = 45; left >= 4; left--) expect(ticks(sec(5 + 45 - left))).toBe(false)
  })

  it('ticks at 3, 2 and 1 left, including the last second', () => {
    for (let left = 3; left >= 1; left--) expect(ticks(sec(5 + 45 - left))).toBe(true)
    expect(ticks(sec(50) - 1)).toBe(true)
  })

  it('ticks through the last 3 seconds of a rest too', () => {
    const restStart = sec(5 + 45)
    expect(ticks(restStart)).toBe(false) // 15 left
    expect(ticks(restStart + sec(11))).toBe(false) // 4 left
    expect(ticks(restStart + sec(12))).toBe(true) // 3 left
  })

  it('ticks at every second of a rest of 3 seconds or less, starting with the first', () => {
    const short = buildPlan(s(2, 30, 3))
    const restStart = sec(5 + 30)
    for (const dt of [0, 1000, 2000]) expect(isFinalCountdown(at(short, restStart + dt))).toBe(true)
  })

  it('does not tick in a rest of 4 seconds until 3 are left', () => {
    const four = buildPlan(s(2, 30, 4))
    const restStart = sec(5 + 30)
    expect(isFinalCountdown(at(four, restStart))).toBe(false)
    expect(isFinalCountdown(at(four, restStart + sec(1)))).toBe(true)
  })

  it('does not tick on the done screen', () => {
    expect(isFinalCountdown(at(plan, plan.totalMs))).toBe(false)
  })
})
