import { formatLength, isFinalCountdown, type Moment, type NextUp, type Phase } from '../engine/index.ts'
import { clockWidthEm, digitsHtml } from '../styles/digits.ts'

type Running = Extract<Moment, { done: false }>

const BANNER: Record<Phase['kind'], { label: string; modifier: string }> = {
  lead: { label: 'Get ready', modifier: 'lead' },
  work: { label: 'Work', modifier: 'work' },
  rest: { label: 'Rest', modifier: 'rest' },
}

function position(phase: Phase, of: number): string {
  if (phase.kind === 'lead') return "Let's work out"
  return `${phase.kind === 'work' ? 'Interval' : 'Rest'} ${phase.n} of ${of}`
}

function nextUpText(next: NextUp): string {
  if (next.kind === 'finish') return 'Finish'
  return `${next.kind === 'work' ? 'Interval' : 'Rest'} ${next.n}`
}

interface Props {
  moment: Running
  paused: boolean
  onTogglePause: () => void
  onStop: () => void
}

/** The lead-in, work and rest screens. They share one layout; the surface and banner differ. */
export function RunScreen({ moment, paused, onTogglePause, onStop }: Props) {
  const { phase, remainingSec, progress, of, nextUp } = moment
  const banner = BANNER[phase.kind]
  // the lead-in counts single seconds (5, 4, 3, 2, 1); work and rest read as m:ss
  const shown = phase.kind === 'lead' ? String(remainingSec) : formatLength(remainingSec)
  const ticking = isFinalCountdown(moment)

  return (
    // the main element stays put between phases, so a focused Stop or Pause keeps its focus
    <main class="nr-screen nr-run">
      {/* keyed by phase: the banner drops in when a phase's screen appears, and not again until the next phase */}
      <span class={`nr-banner nr-banner--${banner.modifier} nr-enter`} key={moment.index}>
        {banner.label}
      </span>
      <div class="nr-pos">{position(phase, of)}</div>
      <div
        // while ticking, each new second is a new element, which plays the tick once. While paused the
        // seconds do not change, so nothing replays.
        class={`nr-numeral nr-numeral--count${ticking ? ' nr-tick' : ''}`}
        key={ticking ? `${moment.index}:${remainingSec}` : moment.index}
        role="timer"
        aria-live="off"
        aria-label={`${shown} ${phase.kind === 'lead' ? 'seconds' : 'remaining'}`}
        style={{ '--nr-count-em': clockWidthEm(shown) }}
        dangerouslySetInnerHTML={{ __html: digitsHtml(shown) }}
      />
      {phase.kind !== 'lead' && (
        // keyed by phase, so each phase gets a new bar that starts empty instead of sliding back
        <div class="nr-progress" key={moment.index} style={{ '--nr-progress': progress }}>
          <i />
        </div>
      )}
      <div class="nr-up-next">
        <span class="nr-up-next__label">Up next</span>
        <span class="nr-up-next__name">{nextUpText(nextUp)}</span>
      </div>
      <div class="nr-controls">
        <button class="nr-btn nr-btn--quiet nr-btn--ghost" type="button" onClick={onStop}>
          Stop
        </button>
        <button class="nr-btn nr-btn--quiet nr-btn--wide" type="button" onClick={onTogglePause}>
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>
    </main>
  )
}
