/**
 * Wraps each digit in a fixed-width cell so a ticking countdown does not shift sideways.
 * Oswald 700 has digits of different widths and no tabular figures. See `.nr-digit`.
 */
/**
 * The width of a clock text such as "11803:35" in em: each digit has a 0.56em cell and a colon is
 * about 0.32em. Set it as `--nr-total-em` or `--nr-count-em` so a long value can shrink to fit.
 */
export function clockWidthEm(text: string): number {
  return (text.match(/\d/g)?.length ?? 0) * 0.56 + (text.match(/:/g)?.length ?? 0) * 0.32
}

export function digitsHtml(text: string): string {
  return text.replace(/\d/g, (d) => `<span class="nr-digit">${d}</span>`)
}
