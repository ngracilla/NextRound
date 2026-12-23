# timer-runner Specification

## Purpose
Runs a configured workout of timed intervals with rest between them, and shows where the user is in it.

## Requirements

### Requirement: Starting a workout
The system SHALL start the workout with the current settings when the user presses Start on the setup screen, beginning with the lead-in.

#### Scenario: Press Start
- **WHEN** the user presses Start
- **THEN** the lead-in screen shows and its countdown runs

### Requirement: Lead-in countdown
The system SHALL run a 5-second countdown before the first work interval, showing 5, 4, 3, 2 and 1, labelled as getting ready. Work interval 1 starts when it ends.

#### Scenario: Lead-in
- **WHEN** the lead-in runs from the start
- **THEN** the screen counts 5, 4, 3, 2, 1 and then work interval 1 starts at its full length

#### Scenario: Next-up during the lead-in
- **WHEN** the lead-in is running
- **THEN** the screen says the next phase is Interval 1

### Requirement: Phase sequence
The system SHALL run the configured number of work intervals, with one rest between each pair of consecutive intervals. No rest follows the final interval. A rest length of zero produces no rest phase.

#### Scenario: Three intervals with rest
- **WHEN** a workout of 3 intervals with rest above zero runs to the end
- **THEN** the phases are: lead-in, interval 1, rest 1, interval 2, rest 2, interval 3, done

#### Scenario: Zero rest
- **WHEN** a workout has a rest length of zero and an interval ends
- **THEN** the next interval starts at once and no rest screen shows

#### Scenario: One interval
- **WHEN** a workout has one interval
- **THEN** the phases are: lead-in, interval 1, done

### Requirement: Work and rest displays
The system SHALL show the time remaining in the current work or rest interval as the most prominent element on screen. The work screen and the rest screen SHALL differ in colour and carry a Work or Rest banner. The time remaining SHALL be shown as `m:ss` and SHALL decrease by one second each second.

#### Scenario: Work interval running
- **WHEN** a work interval of 45 seconds starts
- **THEN** the screen shows the Work banner and 0:45, and one second later shows 0:44

#### Scenario: Rest interval running
- **WHEN** a work interval ends and rest is above zero
- **THEN** the screen changes to the rest colour with the Rest banner and the rest countdown runs

### Requirement: Position label
The system SHALL show "Interval N of TOTAL" during work and "Rest N of R" during rest, where TOTAL is the interval count and R is TOTAL minus 1.

#### Scenario: Third of five
- **WHEN** the third work interval of 5 is running
- **THEN** the screen shows "Interval 3 of 5"

#### Scenario: Third rest
- **WHEN** the third rest of a 5-interval workout is running
- **THEN** the screen shows "Rest 3 of 4"

### Requirement: Next-up
The system SHALL show what comes next during every phase: the following rest, the following interval, or that the workout finishes.

#### Scenario: During work
- **WHEN** work interval 2 of 5 is running and rest is above zero
- **THEN** the next-up line shows Rest 2

#### Scenario: During work with zero rest
- **WHEN** work interval 2 of 5 is running and rest is zero
- **THEN** the next-up line shows Interval 3

#### Scenario: During rest
- **WHEN** rest 2 is running
- **THEN** the next-up line shows Interval 3

#### Scenario: Final interval
- **WHEN** the final work interval is running
- **THEN** the next-up line says the workout finishes

### Requirement: Session controls
The system SHALL show Pause and Stop at every point of a workout, including the lead-in. Pause becomes Resume while paused. Pausing SHALL freeze the countdown and show the pause veil over the current screen. Resuming SHALL continue from the paused value. Stop SHALL end the workout at once and show the setup screen.

#### Scenario: Pause and resume
- **WHEN** a work interval shows 0:30, the user presses Pause, waits a minute and presses Resume
- **THEN** the screen shows 0:30 while paused and counts down from 0:30 after resuming

#### Scenario: Pause in the lead-in
- **WHEN** the user presses Pause during the lead-in
- **THEN** the lead-in freezes and the button reads Resume

#### Scenario: Stop
- **WHEN** the user presses Stop during any phase, paused or not
- **THEN** the workout ends and the setup screen shows with the saved settings

### Requirement: Screen changes
The system SHALL play the stripe wipe when the phase changes while a workout runs, in the colours of the screen that follows, and the new screen SHALL show once the wipe covers the old one. Starting, Stop and the done screen's return button SHALL change screens at once. With reduced motion on, every screen change is at once.

#### Scenario: Work to rest
- **WHEN** a work interval ends and rest is above zero
- **THEN** the wipe plays in the rest colours and the rest screen shows

#### Scenario: Last interval to done
- **WHEN** the final work interval ends
- **THEN** the wipe plays in the done colours and the done screen shows

#### Scenario: Reduced motion
- **WHEN** the system asks for reduced motion and a phase changes
- **THEN** the new screen shows at once with no wipe

#### Scenario: Time stays right through a wipe
- **WHEN** a wipe plays at the start of a phase
- **THEN** the new screen shows the time left that is correct for the elapsed time, not the full length of the phase

### Requirement: Completion
The system SHALL show a done screen after the final work interval ends. It shows the total workout time, which is the interval and rest time only, with neither the lead-in nor any time paused, and it stays until the user chooses to return to the start screen.

#### Scenario: Workout finished
- **WHEN** the final work interval reaches zero
- **THEN** the done screen shows

#### Scenario: Total time
- **WHEN** a workout of 8 intervals of 45 seconds with 15 seconds rest finishes, having been paused for a minute
- **THEN** the done screen shows 7:45, the same as the total on the setup screen

#### Scenario: Staying on the done screen
- **WHEN** the done screen has been shown for any length of time
- **THEN** it stays until the user presses the button that returns to the start screen

#### Scenario: Return to start
- **WHEN** the user presses that button
- **THEN** the setup screen shows with the saved settings

### Requirement: Elapsed-time accuracy
The system SHALL work out the remaining time from timestamps, not by counting ticks.

#### Scenario: Hidden tab
- **WHEN** the tab is hidden for 20 seconds in the middle of a work interval and the user returns
- **THEN** the screen shows the phase and time that are correct for the elapsed time, not the values from before it was hidden

#### Scenario: Hidden past the end
- **WHEN** the tab is hidden until after the workout would have finished and the user returns
- **THEN** the done screen shows
