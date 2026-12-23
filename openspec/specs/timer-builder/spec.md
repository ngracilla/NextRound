# timer-builder Specification

## Purpose
Lets the user set up a workout of timed intervals with rest between them, and shows how long it will take.

## Requirements

### Requirement: First-launch setup
The system SHALL ask for the interval count, the interval length and the rest length when no settings are saved. Lengths are shown in minutes and seconds.

#### Scenario: First launch
- **WHEN** the app opens and no settings are saved
- **THEN** the setup screen is shown with all three questions, starter values and a Start button

### Requirement: Setting values with steppers
The system SHALL let the user change each value with a decrease button and an increase button. The count changes by 1. The interval length and the rest length change by 5 seconds. The system SHALL NOT let a button take a value outside its range.

#### Scenario: Count stepper
- **WHEN** the count is 8 and the user presses the increase button
- **THEN** the count shown is 9

#### Scenario: Length stepper
- **WHEN** the interval length is 0:45 and the user presses the increase button
- **THEN** the length shown is 0:50

#### Scenario: Length shown as minutes and seconds
- **WHEN** the interval length is 95 seconds
- **THEN** it is shown as 1:35

#### Scenario: Edge of the range
- **WHEN** a value is at the edge of its range and the user presses the button that would go past it
- **THEN** the value stays where it is

### Requirement: Allowed ranges
The system SHALL accept an interval count from 1 to 99, an interval length from 5 seconds to 59:55, and a rest length from 0 seconds to 59:55, all as whole numbers of seconds or intervals. Zero rest is valid. A workout can only be started with values in range.

#### Scenario: Lowest values
- **WHEN** the user presses the decrease button until each value stops
- **THEN** the count is 1, the interval length is 0:05 and the rest length is 0:00, and Start is enabled

#### Scenario: Highest values
- **WHEN** the user presses the increase button until each value stops
- **THEN** the count is 99, and each length is 59:55

### Requirement: Total workout time
The system SHALL show the total workout time next to the settings. It is the interval count times the interval length, plus one rest between each pair of consecutive intervals, and does not include the lead-in. The total is always shown as minutes and seconds, in the form `m:ss`.

#### Scenario: Several intervals
- **WHEN** the settings are 8 intervals of 45 seconds with 15 seconds of rest
- **THEN** the total shown is 7:45

#### Scenario: One interval
- **WHEN** the settings are 1 interval of 45 seconds with 15 seconds of rest
- **THEN** the total shown is 0:45, because no rest follows the last interval

#### Scenario: Total follows edits
- **WHEN** the user changes any value
- **THEN** the total updates at once

#### Scenario: Longest workout
- **WHEN** the settings are 99 intervals of 59:55 with 59:55 of rest
- **THEN** the total is shown in minutes and seconds and fits on a 360px wide screen
