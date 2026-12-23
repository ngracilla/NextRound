// The timing engine. Plain TypeScript with no UI or browser imports, so it can be
// tested without a browser. `tsconfig.engine.json` enforces this boundary.
export { formatClock } from './clock.ts'
export { LIMITS, STARTER, formatLength, isValid, step, totalSeconds } from './settings.ts'
export type { Field, Limit, Settings } from './settings.ts'
export { FINAL_COUNTDOWN_SEC, LEAD_IN_SEC, at, buildPlan, isFinalCountdown } from './plan.ts'
export type { Moment, NextUp, Phase, PhaseKind, Plan } from './plan.ts'
export { elapsedMs, isPaused, pause, resume, start } from './session.ts'
export type { Session } from './session.ts'
