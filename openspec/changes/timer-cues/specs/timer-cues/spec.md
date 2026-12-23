## Purpose

Marks phase changes, the last seconds of each phase, and completion with visible cues, so a workout can be followed at a glance.

## ADDED Requirements

### Requirement: Lead-in tick
The system SHALL animate the lead-in number on each of its five seconds.

#### Scenario: Each second of the lead-in
- **WHEN** the lead-in shows 5, 4, 3, 2 and 1
- **THEN** the number plays a tick animation as each new value appears

### Requirement: Banner at each phase change
The system SHALL animate the banner (Get ready, Work or Rest) into place each time a new phase's screen appears, and the banner and screen colour SHALL always match the phase.

#### Scenario: Work to rest
- **WHEN** a work interval ends and the rest screen appears
- **THEN** the Rest banner drops into place

#### Scenario: Lead-in to work
- **WHEN** the lead-in ends and the first work interval appears
- **THEN** the Work banner drops into place

#### Scenario: No replay without a phase change
- **WHEN** the same phase stays on screen from one second to the next
- **THEN** the banner does not animate again

### Requirement: Final countdown tick
The system SHALL animate the countdown number on each of the last 5 seconds of every work and rest interval. An interval of 5 seconds or less SHALL animate at every second, starting with the first. The system SHALL NOT animate the number outside the last 5 seconds, and SHALL NOT animate it while paused.

#### Scenario: Last five seconds
- **WHEN** a work interval of 45 seconds shows 5, 4, 3, 2 and 1
- **THEN** the number animates as each value appears, and not at 45 down to 6

#### Scenario: Short rest
- **WHEN** a rest of 3 seconds runs
- **THEN** the number animates at 3, 2 and 1

#### Scenario: Paused
- **WHEN** the workout is paused in the last 5 seconds
- **THEN** the number does not animate, and it animates again for the next value after resuming

### Requirement: Completion celebration
The system SHALL show confetti on the done screen, pop the heading and total in, bounce the badge, and count the total up from 0:00 to its final value, which stays on screen. Stopping early SHALL show no celebration.

#### Scenario: Workout finished
- **WHEN** the done screen appears
- **THEN** confetti falls, the heading pops in and the total counts up to the workout's total time

#### Scenario: Stopped early
- **WHEN** the user presses Stop
- **THEN** the setup screen shows with no confetti

#### Scenario: Total after the count-up
- **WHEN** the count-up has finished
- **THEN** the total shown equals the workout's total time, for example 7:45

### Requirement: Reduced motion
The system SHALL play no animation for any cue when the system asks for reduced motion, while the colours, banners, text and the final total still show correctly.

#### Scenario: Reduced motion on
- **WHEN** reduced motion is on and a workout runs to the end
- **THEN** no animation plays on any screen, no confetti shows, and the done screen shows the final total at once
