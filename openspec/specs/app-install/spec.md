# app-install Specification

## Purpose
Lets a visitor install NextRound as an app from a landing page, and makes the app installable by browsers.

## Requirements

### Requirement: Landing page
The system SHALL serve a static landing page at the site root, showing the NextRound name, the sentence "An easy workout timer designed for your phone.", one Install button, and a link that opens the app in the browser.

#### Scenario: Visiting the site
- **WHEN** a visitor opens the site root
- **THEN** the landing page shows with the sentence under the name, the Install button and the "Open in your browser" link, and no workout screen

#### Scenario: Open in your browser
- **WHEN** the visitor follows the "Open in your browser" link
- **THEN** the app opens at its own page, showing the setup screen with any saved settings

### Requirement: Install button
The system SHALL let the visitor install the app from the landing page, depending on what the browser can do.

#### Scenario: Browser offers installing
- **WHEN** the browser offers to install the app (as Chrome and Edge do on Android and desktop)
- **THEN** the Install button is enabled, and pressing it opens the browser's install prompt

#### Scenario: iOS
- **WHEN** the visitor is on an iPhone or iPad
- **THEN** pressing the Install button shows the steps to add the app to the Home Screen, because iOS has no install prompt

#### Scenario: Already installed
- **WHEN** the page is open in the installed app, or the app has just been installed
- **THEN** the Install button is not offered, and the page says the app is installed

#### Scenario: Installing not possible
- **WHEN** the browser does not offer installing and is not on iOS
- **THEN** the button is disabled, a short message says that this browser cannot install the app, and the "Open in your browser" link still works

#### Scenario: Waiting for the browser
- **WHEN** the page has just loaded and the browser has not yet said whether it can install
- **THEN** the page shows that it is checking, and does not show the "cannot install" message until a short wait has passed

### Requirement: Installable app
The system SHALL publish a web manifest and a registered service worker so that browsers consider the app installable. The manifest SHALL give the app name, a start page that is the app and not the landing page, standalone display, theme and background colours, and icons of 192 and 512 pixels including a maskable icon. The pages SHALL also give an Apple touch icon.

#### Scenario: Browser checks installability
- **WHEN** a browser checks the site root against its installability rules
- **THEN** it reports no errors

#### Scenario: Opening the installed app
- **WHEN** the user opens the installed app
- **THEN** it opens in its own window at the app's page, on the setup screen, and not on the landing page

#### Scenario: Icons
- **WHEN** the manifest is read
- **THEN** every icon it names exists at the size it claims

### Requirement: Footer
The landing page SHALL end with a footer reading "A product made with love from Nick Gracilla" (love shown as a heart), with the name linking to https://www.nickgracilla.com, and an icon link to Twitter with a text name.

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
