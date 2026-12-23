# Fitness timer app: OpenSpec handover

Dec 22, 2026 · @Nick Gracilla

## Purpose and scope

The web application runs a workout of timed intervals with rest between them. On first launch the user sets the number of intervals, interval length and rest length. Later launches load those settings, and any change becomes the new default.

| In version 1 (proposed) | Out of version 1 (proposed) |
| --- | --- |
| Set interval count, interval length and rest length | User accounts and cloud sync |
| Remember the latest settings as the default | Sharing timers between users |
| Run a timer with pause, resume and stop | Workout history and statistics |
| Sound and visual cues at each phase change | Wearable or health app integration |
| Phone and desktop browser layouts | Native iOS or Android apps |

## How the app works

The user sets up once, then each later launch opens ready to start with the latest settings.

*Diagram: Set up once, then launch ready to start (user flow and session states)*

+ First-launch setup
+ Ready to start
+ Running
+ Complete
+ Paused
+ First-launch setup → Ready to start
+ Ready to start → Running
+ Running → Complete
+ Running → Paused: pause
+ Paused → Running: resume
+ Complete → Ready to start: return to start

1. **First launch:** the user sets the number of intervals, interval length and rest length.
2. **Later launches:** the app opens with the saved settings filled in.
3. **Change:** any valid edit is saved at once as the new default.
4. **Run:** Start says “Let’s work out” and runs a 5-second lead-in countdown. Then a prominent countdown shows the time remaining, work or rest, the interval number (such as 3 of 8) and what comes next. Each work interval opens with a spoken “Let’s go, interval 1” (using its number). Each rest opens with a spoken “Take a break” and shows its own number, such as Rest 3 of 4. Pause and Stop buttons stay on screen throughout. Work is styled red and rest blue. It beeps once a second for the last 5 seconds of both.
5. **Finish:** the app says “Workout done, great job”, shows total time, then returns to the start screen.

## Behavior specs

These are delta specs for the first change, in [OpenSpec’s format](https://github.com/Fission-AI/OpenSpec/blob/main/docs/getting-started.md). Each file goes under `openspec/changes/add-fitness-timer/specs/`.

### timer-builder/spec.md

```markdown
## ADDED Requirements

### Requirement: First-launch setup
The system SHALL ask for interval count, interval length and rest length when no settings are saved. Lengths are entered in minutes and seconds.

#### Scenario: First launch
- GIVEN no saved settings
- WHEN the app opens
- THEN the setup screen is shown

#### Scenario: Invalid value
- GIVEN zero intervals or zero interval length
- WHEN the user tries to start
- THEN the system SHALL block the start and identify the field

#### Scenario: Total time
- GIVEN 8 intervals of 45 seconds with 15 seconds rest
- WHEN the user views the settings
- THEN the total shown is 7:45
```

### timer-defaults/spec.md

```markdown
## ADDED Requirements

### Requirement: Persisted default
The system SHALL save the latest valid settings in the browser and load them on every later launch.

#### Scenario: Return visit
- GIVEN saved settings
- WHEN the app opens again in the same browser
- THEN the settings are filled in and ready to start

#### Scenario: Change default
- GIVEN saved settings of 8 intervals
- WHEN the user changes the count to 10 and reopens the app
- THEN the count shown is 10

#### Scenario: Invalid edit
- GIVEN saved settings
- WHEN the user enters an invalid value
- THEN the last valid default is kept
```

### timer-runner/spec.md

```markdown
## ADDED Requirements

### Requirement: Phase sequence
The system SHALL run the configured number of intervals with a rest between consecutive intervals. No rest follows the final interval.

#### Scenario: Phase change
- GIVEN a running timer
- WHEN a phase reaches zero
- THEN the next phase starts and a sound and visual cue play

#### Scenario: Zero rest
- GIVEN a rest length of zero
- WHEN an interval ends
- THEN the next interval starts immediately

### Requirement: Work countdown display
The system SHALL show the time remaining in the work interval as the most prominent element on screen, styled in red and labeled Work.

#### Scenario: Work interval running
- GIVEN a running work interval
- WHEN each second passes
- THEN the displayed time decreases by one second

### Requirement: Rest countdown display
The system SHALL show the time remaining in the rest interval just as prominently, styled in blue and labeled Rest.

#### Scenario: Rest interval running
- GIVEN a work interval ends and rest is above zero
- WHEN the rest interval starts
- THEN the screen changes from red to blue and the rest countdown runs

### Requirement: Final countdown beeps
The system SHALL beep once per second during the last 5 seconds of every work and rest interval.

#### Scenario: Last five seconds
- GIVEN a running work or rest interval
- WHEN 5, 4, 3, 2 and 1 seconds remain
- THEN one beep plays at each

#### Scenario: Short interval
- GIVEN a work or rest interval of 5 seconds or less
- WHEN it runs
- THEN one beep plays at each remaining second

#### Scenario: Paused
- GIVEN a paused interval
- WHEN time passes
- THEN no beeps play

### Requirement: Spoken interval start
The system SHALL say "Let's go, interval N" at the start of every work interval, where N is the interval number.

#### Scenario: Interval starts
- GIVEN a running session
- WHEN work interval 3 starts
- THEN the app says "Let's go, interval 3"

### Requirement: Interval position label
The system SHALL show "Interval N of TOTAL" during work and "Rest N of R" during rest, where R is TOTAL minus 1.

#### Scenario: Third of five
- GIVEN a session of 5 intervals
- WHEN the third work interval is running
- THEN the screen shows "Interval 3 of 5"

#### Scenario: Third rest
- GIVEN a session of 5 intervals with rest above zero
- WHEN the third rest is running
- THEN the screen shows "Rest 3 of 4"

### Requirement: Spoken rest start
The system SHALL say "Take a break" at the start of every rest interval.

#### Scenario: Rest starts
- GIVEN a running session with rest above zero
- WHEN a work interval before the last one ends
- THEN the app says "Take a break"

### Requirement: Lead-in countdown
The system SHALL run a 5-second countdown before the first work interval, with a beep each second.

#### Scenario: Start workout
- GIVEN valid settings
- WHEN the user presses Start
- THEN the app says "Let's work out" and counts down 5, 4, 3, 2, 1
- AND work interval 1 then starts

### Requirement: Completion message
The system SHALL say "Workout done, great job" when the final work interval ends.

#### Scenario: Workout finished
- GIVEN the final work interval is running
- WHEN it reaches zero
- THEN the completion screen shows and the message is spoken

#### Scenario: Stopped early
- GIVEN a running session
- WHEN the user presses stop
- THEN no completion message is spoken

### Requirement: Session controls
The system SHALL show Pause and Stop buttons at every point in a workout, including the lead-in, work and rest. Pause changes to Resume while paused.

#### Scenario: Stop
- GIVEN a running or paused workout
- WHEN the user presses Stop
- THEN the workout ends, all sounds stop and the start screen shows

#### Scenario: Pause and resume
- GIVEN a running timer
- WHEN the user pauses and later resumes
- THEN the countdown continues from the paused value

### Requirement: Elapsed-time accuracy
The system SHALL derive remaining time from timestamps, not from counting ticks.

#### Scenario: Background tab
- GIVEN a running timer in a hidden tab
- WHEN the user returns
- THEN the display shows the correct phase and remaining time
```

## Data model and technical constraints

The default settings are one small record, so version 1 needs no server or database (proposed).

| Field | Type | Rule |
| --- | --- | --- |
| intervalCount | whole number | 1 or more |
| intervalSec | whole number | Above 0 |
| restSec | whole number | 0 or more |

- **Storage:** browser local storage. Clearing site data resets the app to first-launch setup.
- **Sound:** enable audio when the user presses Start, because browsers restrict autoplay. For the spoken cue, use the browser’s SpeechSynthesis speak() method (developer.mozilla.org/docs/Web/API/SpeechSynthesis/speak).
- **Screen:** request a wake lock while running, where the browser supports it.
- **Background:** sound cues may be delayed or missed while the phone is locked. Test on target devices.
- **Stack:** not chosen. Record the choice in design.md.

## Open decisions

- [ ] Do all intervals share one length and rest (assumed), or can each differ?
- [ ] Is one default configuration enough (assumed), or are several named workouts needed?
- [ ] Must it work offline or be installable on a phone?
- [ ] Is browser-only storage acceptable, or are accounts needed?
- [ ] Which framework and hosting?

Once these are settled, run `/opsx:propose add-fitness-timer` with this document as input, and review the generated files against the specs above.
