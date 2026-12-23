import { clockWidthEm, digitsHtml } from '../styles/digits.ts'

interface Props {
  /** The workout's length as m:ss, without the lead-in or any time paused. */
  total: string
  onBack: () => void
}

/** Shown after the final interval. It stays until the user goes back to the start screen. */
export function DoneScreen({ total, onBack }: Props) {
  return (
    <main class="nr-screen nr-done">
      <div class="nr-done__mid">
        <div class="nr-mark nr-mark--lg" aria-hidden="true">
          💪
        </div>
        <h1 class="nr-cheer">
          <span class="nr-numeral">Workout done,</span>
          <span class="nr-numeral">great job</span>
        </h1>
        <div class="nr-total">
          <span class="nr-total__label">Total workout time</span>
          <div
            class="nr-numeral nr-numeral--total"
            aria-label={`Total workout time ${total}`}
            style={{ '--nr-total-em': clockWidthEm(total) }}
            dangerouslySetInnerHTML={{ __html: digitsHtml(total) }}
          />
        </div>
      </div>
      <button class="nr-btn" type="button" onClick={onBack}>
        Back to start
      </button>
    </main>
  )
}
