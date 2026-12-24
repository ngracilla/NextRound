## ADDED Requirements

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
