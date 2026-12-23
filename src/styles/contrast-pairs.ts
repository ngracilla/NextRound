/** The colour pairs the design relies on. The unit test checks them and the style guide shows them. */
export interface Pair {
  label: string
  fg: string // token name
  bg: string // token name
  min: number // minimum contrast ratio
}

export const PAIRS: Pair[] = [
  { label: 'White text on work orange', fg: '--nr-white', bg: '--nr-orange', min: 4.5 },
  { label: 'Cream numerals on work orange', fg: '--nr-cream', bg: '--nr-orange', min: 4.5 },
  { label: 'White text on rest teal', fg: '--nr-white', bg: '--nr-teal', min: 4.5 },
  { label: 'Cream numerals on rest teal', fg: '--nr-cream', bg: '--nr-teal', min: 4.5 },
  { label: 'Orange numerals on cream', fg: '--nr-orange', bg: '--nr-cream', min: 4.5 },
  { label: 'Brown text on cream', fg: '--nr-brown', bg: '--nr-cream', min: 4.5 },
  { label: 'Brown on mustard (WORK banner, notice)', fg: '--nr-brown', bg: '--nr-mustard', min: 4.5 },
  { label: 'Teal on cream (REST banner)', fg: '--nr-teal', bg: '--nr-cream', min: 4.5 },
  { label: 'Cream on brown (lead-in banner)', fg: '--nr-cream', bg: '--nr-brown', min: 4.5 },
  { label: 'Work orange against rest teal (lightness gap)', fg: '--nr-orange', bg: '--nr-teal', min: 1.5 },
]
