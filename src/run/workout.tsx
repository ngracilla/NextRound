import { useEffect, useMemo, useRef, useState } from 'preact/hooks'
import {
  at,
  buildPlan,
  elapsedMs,
  isPaused,
  pause,
  resume,
  start,
  totalSeconds,
  type Moment,
  type Settings,
} from '../engine/index.ts'
import { Confetti } from './confetti.tsx'
import { DoneScreen } from './done-screen.tsx'
import { RunScreen } from './run-screen.tsx'

type Surface = 'cream' | 'work' | 'rest'

/** The wipe covers the old screen after this long, and then the new one is shown. */
const WIPE_COVER_MS = 400
const WIPE_FADE_MS = 140
const TICK_MS = 100

const surfaceOf = (m: Moment): Surface => (m.done || m.phase.kind === 'lead' ? 'cream' : m.phase.kind)
const keyOf = (m: Moment) => (m.done ? 'done' : m.index)
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface Props {
  settings: Settings
  /** Called on Stop and on the done screen's button. */
  onExit: () => void
}

export function Workout({ settings, onExit }: Props) {
  const plan = useMemo(() => buildPlan(settings), [settings])
  const [session, setSession] = useState(() => start(Date.now()))
  const [now, setNow] = useState(() => Date.now())

  // Time comes from timestamps: every tick, and on return to a hidden tab, the screen is
  // worked out again from the clock. Ticks are never counted.
  useEffect(() => {
    const tick = () => setNow(Date.now())
    const id = window.setInterval(tick, TICK_MS)
    document.addEventListener('visibilitychange', tick)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [])

  const live = at(plan, elapsedMs(session, now))
  const liveKey = keyOf(live)
  const latest = useRef(live)
  latest.current = live

  // What is on screen can lag behind the clock while a wipe plays over the old screen.
  const [shownKey, setShownKey] = useState<string | number>(liveKey)
  const [wipe, setWipe] = useState<{ surface: Surface; out: boolean } | null>(null)
  const held = useRef(live)
  const view = shownKey === liveKey ? live : held.current
  held.current = view

  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  useEffect(() => {
    if (liveKey === shownKey || wipe) return
    if (reducedMotion()) {
      setShownKey(liveKey)
      return
    }
    setWipe({ surface: surfaceOf(live), out: false })
    timers.current.push(
      window.setTimeout(() => {
        // show whatever phase the clock is in by now, so the time is already right
        setShownKey(keyOf(latest.current))
        setWipe((w) => (w ? { ...w, out: true } : w))
      }, WIPE_COVER_MS),
      window.setTimeout(() => setWipe(null), WIPE_COVER_MS + WIPE_FADE_MS),
    )
  }, [liveKey, shownKey, wipe])

  const paused = isPaused(session)
  const togglePause = () => {
    // one timestamp for both, so the screen's clock and the session never disagree
    const t = Date.now()
    setNow(t)
    setSession((s) => (isPaused(s) ? resume(s, t) : pause(s, t)))
  }

  return (
    <div class="nr-page" data-surface={surfaceOf(view)} data-paused={String(paused && !view.done)}>
      {view.done ? (
        <>
          <Confetti />
          <DoneScreen totalSec={totalSeconds(settings)} onBack={onExit} />
        </>
      ) : (
        <>
          <RunScreen moment={view} paused={paused} onTogglePause={togglePause} onStop={onExit} />
          <div class="nr-veil" aria-hidden="true">
            <span class="nr-banner nr-banner--work nr-veil__banner">Paused</span>
            <div class="nr-veil__hint">Tap Resume to keep going</div>
          </div>
        </>
      )}
      {wipe && (
        <div
          class={`nr-wipe${wipe.out ? ' nr-wipe--out' : ''}`}
          data-surface={wipe.surface}
          style={{
            '--nr-wipe-color': 'var(--nr-bg)',
            '--nr-wipe-1': 'var(--nr-stripe-1)',
            '--nr-wipe-2': 'var(--nr-stripe-2)',
            '--nr-wipe-3': 'var(--nr-stripe-3)',
          }}
        >
          <div class="nr-wipe__stripes" />
        </div>
      )}
    </div>
  )
}
