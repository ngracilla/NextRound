import { describe, expect, it } from 'vitest'
import { digitsHtml } from './digits.ts'

describe('digitsHtml', () => {
  it('wraps each digit and leaves the colon alone', () => {
    expect(digitsHtml('7:45')).toBe(
      '<span class="nr-digit">7</span>:<span class="nr-digit">4</span><span class="nr-digit">5</span>',
    )
  })
})
