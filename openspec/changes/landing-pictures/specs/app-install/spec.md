## MODIFIED Requirements

### Requirement: Landing page
The system SHALL serve a static landing page at the site root, showing the NextRound name, the sentence "Set your intervals once, then just train while NextRound keeps the time.", one Install button, and a link that opens the app in the browser.

#### Scenario: Visiting the site
- **WHEN** a visitor opens the site root
- **THEN** the landing page shows with the sentence under the name, the Install button and the "Open in your browser" link, and no workout screen

#### Scenario: Open in your browser
- **WHEN** the visitor follows the "Open in your browser" link
- **THEN** the app opens at its own page, showing the setup screen with any saved settings

## ADDED Requirements

### Requirement: Footer
The landing page SHALL end with a footer reading "A product made with love from Nick Gracilla" (love shown as a heart), with the name linking to https://www.nickgracilla.com, and icon links to Twitter and LinkedIn, each with a text name.

#### Scenario: Following the name
- **WHEN** the visitor follows the name in the footer
- **THEN** https://www.nickgracilla.com opens

### Requirement: Pictures of the app
The landing page SHALL show four pictures taken from the app, in this order and with these captions:

1. Setup: "Set how many intervals and how long for work and rest."
2. Work: "Work intervals show a big countdown."
3. Rest: "Rest breaks give a chance to cool down."
4. Done: "Finishes with your total workout time."

Each picture SHALL have a text alternative that says which screen it shows.

#### Scenario: Narrow screen
- **WHEN** the visitor opens the landing page on a screen too narrow for four pictures side by side
- **THEN** the pictures are in one row that scrolls sideways and settles on a picture, with part of the next one visible, and the page itself does not scroll sideways

#### Scenario: Wide screen
- **WHEN** the visitor opens the landing page in a laptop or desktop window 1280 pixels wide
- **THEN** all four pictures and captions are visible side by side

#### Scenario: Install stays in reach
- **WHEN** the page is opened on a screen of 360 by 640 pixels or larger
- **THEN** the Install button is visible without scrolling

#### Scenario: Keyboard
- **WHEN** the row scrolls and the visitor moves to it with the keyboard
- **THEN** the arrow keys scroll it
