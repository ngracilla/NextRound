import { useState } from 'preact/hooks'
import type { Settings } from './engine/index.ts'
import { Workout } from './run/workout.tsx'
import { SetupScreen } from './setup/setup-screen.tsx'

export function App() {
  // the settings of the workout that is running, or null while on the setup screen
  const [running, setRunning] = useState<Settings | null>(null)

  if (running) return <Workout settings={running} onExit={() => setRunning(null)} />
  return (
    <div class="nr-page" data-surface="cream">
      <SetupScreen onStart={setRunning} />
    </div>
  )
}
