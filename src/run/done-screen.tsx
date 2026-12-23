import { useEffect, useState } from 'preact/hooks'
import { formatLength } from '../engine/index.ts'
import { clockWidthEm, digitsHtml } from '../styles/digits.ts'

/** The total starts counting after the heading has popped in, and takes this long. */
const COUNT_DELAY_MS = 450
const COUNT_MS = 1400

interface Props {
  /** The workout's length in seconds, without the lead-in or any time paused. */
  totalSec: number
  onBack: () => void
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Shown after the final interval. It stays until the user goes back to the start screen. */
export function DoneScreen({ totalSec, onBack }: Props) {
  const final = formatLength(totalSec)
  // the total counts up from 0:00, or shows its final value at once under reduced motion
  const [counted, setCounted] = useState(() => (reducedMotion() ? totalSec : 0))

  useEffect(() => {
    if (reducedMotion()) {
      setCounted(totalSec)
      return
    }
    const start = performance.now() + COUNT_DELAY_MS
    let frame = 0
    const step = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start) / COUNT_MS))
      setCounted(Math.round(totalSec * (1 - (1 - k) ** 3)))
      if (k < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [totalSec])

  return (
    <main class="nr-screen nr-done">
      <div class="nr-done__mid">
        <div class="nr-mark nr-mark--lg nr-bounce" aria-hidden="true">
          💪
        </div>
        <h1 class="nr-cheer">
          <span class="nr-numeral nr-pop">Workout done,</span>
          <span class="nr-numeral nr-pop nr-pop--late">great job</span>
        </h1>
        <div class="nr-total">
          <span class="nr-total__label">Total workout time</span>
          <div
            class="nr-numeral nr-numeral--total nr-pop nr-pop--skew"
            aria-label={`Total workout time ${final}`}
            // sized for the final value, so the count-up does not change the font size
            style={{ '--nr-total-em': clockWidthEm(final) }}
            dangerouslySetInnerHTML={{ __html: digitsHtml(formatLength(counted)) }}
          />
        </div>
      </div>
      <button class="nr-btn" type="button" onClick={onBack}>
        Back to start
      </button>
    </main>
  )
}
