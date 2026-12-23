import { describe, expect, it } from 'vitest'
import { at, buildPlan } from './plan.ts'
import { elapsedMs, isPaused, pause, resume, start } from './session.ts'

const sec = (n: number) => n * 1000

describe('session clock', () => {
  it('counts time since the start', () => {
    expect(elapsedMs(start(sec(100)), sec(130))).toBe(sec(30))
  })

  it('never goes below zero, even if the system clock steps back', () => {
    expect(elapsedMs(start(sec(100)), sec(90))).toBe(0)
  })

  it('freezes while paused, however long the pause lasts', () => {
    const paused = pause(start(0), sec(30))
    expect(isPaused(paused)).toBe(true)
    expect(elapsedMs(paused, sec(30))).toBe(sec(30))
    expect(elapsedMs(paused, sec(90))).toBe(sec(30))
  })

  it('continues from the paused value after resuming', () => {
    const resumed = resume(pause(start(0), sec(30)), sec(90))
    expect(isPaused(resumed)).toBe(false)
    expect(elapsedMs(resumed, sec(90))).toBe(sec(30))
    expect(elapsedMs(resumed, sec(95))).toBe(sec(35))
  })

  it('adds up several pauses', () => {
    let s = start(0)
    s = pause(s, sec(10))
    s = resume(s, sec(20)) // 10s paused
    s = pause(s, sec(30))
    s = resume(s, sec(45)) // 15s paused
    expect(elapsedMs(s, sec(50))).toBe(sec(50 - 25))
  })

  it('ignores a second pause or a second resume', () => {
    const paused = pause(start(0), sec(10))
    expect(pause(paused, sec(20))).toBe(paused)
    const running = start(0)
    expect(resume(running, sec(20))).toBe(running)
  })
})

describe('session against a plan', () => {
  const plan = buildPlan({ intervalCount: 8, intervalSec: 45, restSec: 15 })

  it('pausing in the lead-in freezes the lead-in', () => {
    const paused = pause(start(0), sec(2.5))
    const m = at(plan, elapsedMs(paused, sec(600)))
    expect(m.done).toBe(false)
    if (!m.done) expect([m.phase.kind, m.remainingSec]).toEqual(['lead', 3])
  })

  it('shows 0:30 while paused at 0:30 and counts down from there after a long pause', () => {
    // 5s lead-in + 15s of the first interval = 30 left
    const paused = pause(start(0), sec(20))
    const during = at(plan, elapsedMs(paused, sec(80)))
    if (during.done) throw new Error('done')
    expect(during.remainingSec).toBe(30)
    const resumed = resume(paused, sec(80))
    const after = at(plan, elapsedMs(resumed, sec(90)))
    if (after.done) throw new Error('done')
    expect(after.remainingSec).toBe(20)
  })

  it('finishes at the plan length even after a minute of pause', () => {
    const resumed = resume(pause(start(0), sec(100)), sec(160)) // 60s paused
    const endsAt = plan.totalMs + sec(60)
    expect(at(plan, elapsedMs(resumed, endsAt - 1)).done).toBe(false)
    expect(at(plan, elapsedMs(resumed, endsAt)).done).toBe(true)
  })

  it('shows the right phase when the clock jumps ahead, as after a hidden tab', () => {
    const m = at(plan, elapsedMs(start(0), sec(5 + 45 + 15 + 20)))
    if (m.done) throw new Error('done')
    expect([m.phase.kind, m.phase.n, m.remainingSec]).toEqual(['work', 2, 25])
  })

  it('is done when the clock jumps past the end', () => {
    expect(at(plan, elapsedMs(start(0), plan.totalMs + sec(500))).done).toBe(true)
  })
})
