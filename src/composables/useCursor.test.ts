import { describe, it, expect, beforeEach } from 'vitest'

describe('useCursor', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="cursor-dot"></div>
      <div id="cursor-glow"></div>
    `
  })

  it('moves cursor-dot with transform, not left/top', async () => {
    const { useCursor } = await import('./useCursor')
    useCursor()
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 120, clientY: 240 }))
    const dot = document.getElementById('cursor-dot')!
    expect(dot.style.left).toBe('')
    expect(dot.style.top).toBe('')
    expect(dot.style.transform).toContain('translate')
  })
})
