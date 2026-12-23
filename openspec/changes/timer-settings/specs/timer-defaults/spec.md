## Purpose

Remembers the user's latest valid workout settings in the browser, so every later launch opens ready to start.

## ADDED Requirements

### Requirement: Persisted default
The system SHALL save the latest valid settings in browser local storage as soon as they change, and SHALL load them, filled in and ready to start, on every later launch in the same browser.

#### Scenario: Return visit
- **WHEN** the app opens again in the same browser with saved settings
- **THEN** the saved values are filled in and Start is enabled

#### Scenario: Change the default
- **WHEN** the saved count is 8, the user changes it to 10, and the app is reopened
- **THEN** the count shown is 10

#### Scenario: Starting saves
- **WHEN** the user presses Start with valid settings
- **THEN** those settings are saved, even if they were never edited

### Requirement: Invalid edits are not saved
The system SHALL keep the last valid saved settings when the user enters an invalid value.

#### Scenario: Invalid edit
- **WHEN** saved settings exist and the user enters an invalid value, then reopens the app
- **THEN** the last valid saved settings are shown and the invalid value is gone

### Requirement: Missing or unreadable settings show setup
The system SHALL show the first-launch setup when saved settings are missing, unreadable or no longer valid, and SHALL NOT crash when browser storage is unavailable.

#### Scenario: Cleared storage
- **WHEN** the user clears the site's data and reopens the app
- **THEN** the first-launch setup is shown

#### Scenario: Damaged record
- **WHEN** the saved record is not valid JSON or holds out-of-range values
- **THEN** it is ignored and the first-launch setup is shown

#### Scenario: Storage unavailable
- **WHEN** the browser refuses access to local storage
- **THEN** the setup screen still works for the current visit, and nothing is saved
