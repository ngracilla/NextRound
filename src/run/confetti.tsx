import { useMemo } from 'preact/hooks'

const COLOURS = ['--nr-orange', '--nr-mustard', '--nr-teal', '--nr-tangerine', '--nr-brown']
const PIECES = 32

/** Confetti for the done screen. Each piece is placed and timed at random, once, when it appears. */
export function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: PIECES }, (_, i) => {
        const size = 8 + Math.random() * 10
        const round = i % 3 === 0
        const duration = 3.6 + Math.random() * 3
        return {
          left: `${(Math.random() * 100).toFixed(1)}%`,
          width: `${size.toFixed(0)}px`,
          height: `${(round ? size : size * 1.6).toFixed(0)}px`,
          background: `var(${COLOURS[i % COLOURS.length]})`,
          borderRadius: round ? '50%' : '2px',
          animationDuration: `${duration.toFixed(1)}s`,
          // a negative delay starts each piece part-way down, so the screen is full from the start
          animationDelay: `-${(Math.random() * duration).toFixed(1)}s`,
        }
      }),
    [],
  )
  return (
    <div class="nr-confetti-field" aria-hidden="true">
      {pieces.map((style, i) => (
        <i class="nr-confetti" style={style} key={i} />
      ))}
    </div>
  )
}
