import { describe, it, expect } from 'vitest'
import { SP } from './usePixelArt'

describe('sprite data integrity', () => {
  it('每個狀態有 32 rows', () => {
    for (const [state, rows] of Object.entries(SP)) {
      expect(rows.length, `${state} should have 32 rows`).toBe(32)
    }
  })

  it('每個 row 是 32 字元', () => {
    for (const [state, rows] of Object.entries(SP)) {
      rows.forEach((row, i) => {
        expect(row.length, `${state}[${i}] should be 32 chars`).toBe(32)
      })
    }
  })
})
