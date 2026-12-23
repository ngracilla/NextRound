import type { Settings } from './settings.ts'

/** Length of the get-ready countdown before work interval 1. */
export const LEAD_IN_SEC = 5

export type PhaseKind = 'lead' | 'work' | 'rest'

export interface Phase {
  kind: PhaseKind
  /** Which interval or rest this is, counting from 1. The lead-in is 0. */
  n: number
  sec: number
}

/** What comes after the current phase. */
export type NextUp = { kind: 'work' | 'rest'; n: number } | { kind: 'finish' }

export interface Plan {
  settings: Settings
  phases: Phase[]
  /** Length of the whole workout in milliseconds, lead-in included. */
  totalMs: number
}

/** The moment in a workout that a given elapsed time falls in. */
export type Moment =
  | {
      done: false
      /** Position in `plan.phases`, so a caller can tell when the phase changed. */
      index: number
      phase: Phase
      /** Whole seconds left, rounded up: a 45-second phase reads 45 at its start and 1 at its end. */
      remainingSec: number
      /** How far through the phase, from 0 to 1. */
      progress: number
      /** The "N of TOTAL" in "Interval N of TOTAL" or "Rest N of R". 0 during the lead-in. */
      of: number
      nextUp: NextUp
    }
  | { done: true }

/**
 * The phases of a workout: the lead-in, then each work interval with a rest between
 * consecutive intervals. No rest follows the last interval, and a rest length of zero
 * leaves out the rest phases altogether.
 */
export function buildPlan(settings: Settings): Plan {
  const { intervalCount, intervalSec, restSec } = settings
  const phases: Phase[] = [{ kind: 'lead', n: 0, sec: LEAD_IN_SEC }]
  for (let n = 1; n <= intervalCount; n++) {
    phases.push({ kind: 'work', n, sec: intervalSec })
    if (n < intervalCount && restSec > 0) phases.push({ kind: 'rest', n, sec: restSec })
  }
  const totalMs = phases.reduce((sum, p) => sum + p.sec * 1000, 0)
  return { settings, phases, totalMs }
}

function nextUpAfter(plan: Plan, index: number): NextUp {
  const next = plan.phases[index + 1]
  return next ? { kind: next.kind as 'work' | 'rest', n: next.n } : { kind: 'finish' }
}

/** Looks up the phase, the time left and what is next at `elapsedMs` into the workout. */
export function at(plan: Plan, elapsedMs: number): Moment {
  const elapsed = Math.max(0, elapsedMs)
  if (elapsed >= plan.totalMs) return { done: true }
  let start = 0
  for (let index = 0; index < plan.phases.length; index++) {
    const phase = plan.phases[index]
    const end = start + phase.sec * 1000
    if (elapsed < end) {
      return {
        done: false,
        index,
        phase,
        remainingSec: Math.ceil((end - elapsed) / 1000),
        progress: (elapsed - start) / (end - start),
        of: phase.kind === 'work' ? plan.settings.intervalCount : phase.kind === 'rest' ? plan.settings.intervalCount - 1 : 0,
        nextUp: nextUpAfter(plan, index),
      }
    }
    start = end
  }
  return { done: true }
}

/** How many seconds from the end of a work or rest interval the number ticks. */
export const FINAL_COUNTDOWN_SEC = 3

/**
 * True when the number on screen should tick: during the last 3 seconds of every work and rest
 * interval, and not in the lead-in. An interval of 3 seconds or less is in its final countdown
 * from its first second.
 */
export function isFinalCountdown(moment: Moment): boolean {
  if (moment.done || moment.phase.kind === 'lead') return false
  return moment.remainingSec <= FINAL_COUNTDOWN_SEC
}
