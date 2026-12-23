import { useEffect, useRef } from 'preact/hooks'

const FIRST_REPEAT_MS = 450
const REPEAT_MS = 110

interface Props {
  label: string
  symbol: string
  disabled: boolean
  onStep: () => void
}

/**
 * A round − or + button. A press steps once, and holding it keeps stepping.
 * Keyboard presses (Enter or Space) step once each.
 */
export function StepperButton({ label, symbol, disabled, onStep }: Props) {
  const timer = useRef<number | undefined>(undefined)
  // always call the latest onStep, even from a timer started before a re-render
  const latest = useRef(onStep)
  latest.current = onStep

  const stop = () => {
    window.clearTimeout(timer.current)
    timer.current = undefined
  }
  const repeat = (delay: number) => {
    timer.current = window.setTimeout(() => {
      latest.current()
      repeat(REPEAT_MS)
    }, delay)
  }

  useEffect(() => stop, [])
  // reaching the end of the range ends a hold
  useEffect(() => {
    if (disabled) stop()
  }, [disabled])

  return (
    <button
      class="nr-stepper__btn"
      type="button"
      aria-label={label}
      disabled={disabled}
      onPointerDown={(e) => {
        if (e.button !== 0) return
        // a second finger on the same button must not start a second repeat chain
        stop()
        latest.current()
        repeat(FIRST_REPEAT_MS)
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      // a pointer press has detail 1 or more and already stepped; a keyboard press has detail 0
      onClick={(e) => {
        if (e.detail === 0) latest.current()
      }}
    >
      {symbol}
    </button>
  )
}
