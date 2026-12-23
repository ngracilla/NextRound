/**
 * Wraps each digit in a fixed-width cell so a ticking countdown does not shift sideways.
 * Oswald 700 has digits of different widths and no tabular figures. See `.nr-digit`.
 */
export function digitsHtml(text: string): string {
  return text.replace(/\d/g, (d) => `<span class="nr-digit">${d}</span>`)
}
