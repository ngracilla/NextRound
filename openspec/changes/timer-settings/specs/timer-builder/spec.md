## Purpose

Lets the user set up a workout of timed intervals with rest between them, and shows how long it will take.

## ADDED Requirements

### Requirement: First-launch setup
The system SHALL ask for the interval count, the interval length and the rest length when no settings are saved. Lengths are entered in minutes and seconds.

#### Scenario: First launch
- **WHEN** the app opens and no settings are saved
- **THEN** the setup screen is shown with all three questions and a Start button

#### Scenario: Entering a length
- **WHEN** the user types a length as `m:ss` or as a number of seconds
- **THEN** the value is read as minutes and seconds, so `1:30` and `90` both mean one minute thirty seconds

### Requirement: Settings validation
The system SHALL accept an interval count from 1 to 99, an interval length from 1 second to 59:59, and a rest length from 0 seconds to 59:59, all as whole numbers. The system SHALL NOT allow a workout to start while any value is invalid, and SHALL identify each invalid field.

#### Scenario: Invalid interval count
- **WHEN** the interval count is 0, empty or not a whole number
- **THEN** the interval count field is marked invalid with a message, and Start is disabled

#### Scenario: Zero interval length
- **WHEN** the interval length is 0:00
- **THEN** the interval length field is marked invalid with a message, and Start is disabled

#### Scenario: Zero rest is valid
- **WHEN** the rest length is 0:00 and the other values are valid
- **THEN** no field is marked invalid and Start is enabled

#### Scenario: Fixing an invalid value
- **WHEN** the user corrects an invalid field
- **THEN** the mark and message disappear, and Start is enabled if every field is now valid

#### Scenario: Steppers stay in range
- **WHEN** the user presses a stepper button at the edge of a field's range
- **THEN** the value stays at the edge and does not become invalid

### Requirement: Total workout time
The system SHALL show the total workout time next to the settings. It is the interval count times the interval length, plus one rest between each pair of consecutive intervals, and does not include the lead-in. Totals under one hour show as `m:ss`, and longer totals as `h:mm:ss`.

#### Scenario: Several intervals
- **WHEN** the settings are 8 intervals of 45 seconds with 15 seconds of rest
- **THEN** the total shown is 7:45

#### Scenario: One interval
- **WHEN** the settings are 1 interval of 45 seconds with 15 seconds of rest
- **THEN** the total shown is 0:45, because no rest follows the last interval

#### Scenario: Total follows edits
- **WHEN** the user changes any valid field
- **THEN** the total updates at once

#### Scenario: Invalid settings
- **WHEN** any field is invalid
- **THEN** the total shows a dash instead of a time

#### Scenario: Long workout
- **WHEN** the settings are 99 intervals of 59:59 with 59:59 of rest
- **THEN** the total is shown as hours, minutes and seconds and fits on the screen
