/**
 * A running workout's clock. It records when the workout started and how long it has
 * been paused, so the elapsed time can be worked out from any timestamp. Every function
 * takes `now` (milliseconds, for example from `Date.now()`) and returns a new session.
 */
export interface Session {
  startedAt: number
  /** Total time spent paused in earlier pauses. */
  pausedMs: number
  /** When the current pause began, or null while running. */
  pausedAt: number | null
}

export function start(now: number): Session {
  return { startedAt: now, pausedMs: 0, pausedAt: null }
}

export function isPaused(session: Session): boolean {
  return session.pausedAt !== null
}

/** Freezes the clock. Pausing a paused session changes nothing. */
export function pause(session: Session, now: number): Session {
  return session.pausedAt === null ? { ...session, pausedAt: now } : session
}

/** Continues from where the pause began. Resuming a running session changes nothing. */
export function resume(session: Session, now: number): Session {
  if (session.pausedAt === null) return session
  return { ...session, pausedMs: session.pausedMs + (now - session.pausedAt), pausedAt: null }
}

/** Active time since the start, in milliseconds. It does not count paused time and never goes below 0. */
export function elapsedMs(session: Session, now: number): number {
  const until = session.pausedAt ?? now
  return Math.max(0, until - session.startedAt - session.pausedMs)
}
