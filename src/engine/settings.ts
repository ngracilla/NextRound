import { formatClock } from './clock.ts'

/** A workout: how many intervals, how long each lasts, and the rest between them. */
export interface Settings {
  intervalCount: number // whole number of intervals
  intervalSec: number // seconds per work interval
  restSec: number // seconds of rest between consecutive intervals
}

export type Field = keyof Settings

export interface Limit {
  min: number
  max: number
  step: number
}

/** The allowed range and the stepper size for each field. 3595 seconds is 59:55. */
export const LIMITS: Record<Field, Limit> = {
  intervalCount: { min: 1, max: 99, step: 1 },
  intervalSec: { min: 5, max: 3595, step: 5 },
  restSec: { min: 0, max: 3595, step: 5 },
}

/** Shown on a first launch. Nothing is saved until the user changes something or presses Start. */
export const STARTER: Settings = { intervalCount: 8, intervalSec: 45, restSec: 15 }

const FIELDS = Object.keys(LIMITS) as Field[]

/** Moves one field a step up (1) or down (-1), staying inside its range. */
export function step(settings: Settings, field: Field, direction: 1 | -1): Settings {
  const { min, max, step: size } = LIMITS[field]
  const next = Math.min(max, Math.max(min, settings[field] + direction * size))
  return { ...settings, [field]: next }
}

/** True when the value is an object whose three fields are whole numbers inside their ranges. */
export function isValid(value: unknown): value is Settings {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Record<string, unknown>
  return FIELDS.every((field) => {
    const n = record[field]
    const { min, max } = LIMITS[field]
    return typeof n === 'number' && Number.isInteger(n) && n >= min && n <= max
  })
}

/** Total workout time in seconds: every interval plus one rest between each pair. No lead-in. */
export function totalSeconds(settings: Settings): number {
  const { intervalCount, intervalSec, restSec } = settings
  return intervalCount * intervalSec + (intervalCount - 1) * restSec
}

/** A length or a total as m:ss, for example 95 becomes "1:35". */
export function formatLength(seconds: number): string {
  return formatClock(seconds)
}
