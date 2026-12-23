import { useState } from 'preact/hooks'
import { LIMITS, STARTER, formatLength, step, totalSeconds, type Field, type Settings } from '../engine/index.ts'
import { loadSettings, saveSettings } from '../storage/settings-store.ts'
import { digitsHtml } from '../styles/digits.ts'
import { StepperButton } from './stepper-button.tsx'

interface Row {
  field: Field
  question: string
  show: (value: number) => string
  less: string
  more: string
}

const ROWS: Row[] = [
  { field: 'intervalCount', question: 'How many intervals?', show: String, less: 'Fewer intervals', more: 'More intervals' },
  { field: 'intervalSec', question: 'How long for each?', show: formatLength, less: 'Shorter intervals', more: 'Longer intervals' },
  { field: 'restSec', question: 'How much rest?', show: formatLength, less: 'Less rest', more: 'More rest' },
]

interface Props {
  /** Called with the saved settings when Start is pressed. The runner supplies it (#6). */
  onStart?: (settings: Settings) => void
}

export function SetupScreen({ onStart }: Props) {
  // saved settings if there are any, otherwise the starter values (not saved until a change or Start)
  const [settings, setSettings] = useState<Settings>(() => loadSettings() ?? STARTER)

  const change = (field: Field, direction: 1 | -1) =>
    setSettings((current) => {
      const next = step(current, field, direction)
      if (next[field] !== current[field]) saveSettings(next)
      return next
    })

  const start = () => {
    saveSettings(settings)
    onStart?.(settings)
  }

  const total = formatLength(totalSeconds(settings))
  // width of the total in em, so a long one can shrink to fit (see .nr-numeral--total)
  const totalEm = (total.match(/\d/g)?.length ?? 0) * 0.56 + (total.match(/:/g)?.length ?? 0) * 0.32

  return (
    <main class="nr-screen">
      <div class="nr-brand">
        <div class="nr-mark" aria-hidden="true">
          💪
        </div>
        <h1 class="nr-wordmark" aria-label="NextRound">
          <span class="nr-numeral" aria-hidden="true">Next</span>
          <span class="nr-numeral" aria-hidden="true">Round</span>
        </h1>
      </div>
      <p class="nr-tagline">Let's get this done!</p>

      {ROWS.map(({ field, question, show, less, more }) => {
        const value = settings[field]
        const { min, max } = LIMITS[field]
        return (
          <div class="nr-row" role="group" aria-label={question} key={field}>
            <span class="nr-row__label" aria-hidden="true">{question}</span>
            <div class="nr-stepper">
              <StepperButton label={less} symbol="−" disabled={value <= min} onStep={() => change(field, -1)} />
              <output
                class="nr-stepper__value"
                aria-label={`${question} ${show(value)}`}
                dangerouslySetInnerHTML={{ __html: digitsHtml(show(value)) }}
              />
              <StepperButton label={more} symbol="+" disabled={value >= max} onStep={() => change(field, 1)} />
            </div>
          </div>
        )
      })}

      <div class="nr-total">
        <span class="nr-total__label">Total workout time</span>
        <div
          class="nr-numeral nr-numeral--total"
          role="status"
          aria-label={`Total workout time ${total}`}
          style={{ '--nr-total-em': totalEm }}
          dangerouslySetInnerHTML={{ __html: digitsHtml(total) }}
        />
      </div>

      <button class="nr-btn" type="button" onClick={start}>
        Start
      </button>
    </main>
  )
}
