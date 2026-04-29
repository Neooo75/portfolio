import { getCurrentInstance, onMounted, onUnmounted } from 'vue'

export function useCursor() {
  let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0
  let rafId = 0
  let dot: HTMLElement | null = null
  let glow: HTMLElement | null = null

  function onMouseMove(e: MouseEvent) {
    mouseX = e.clientX
    mouseY = e.clientY
    if (dot) {
      dot.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`
    }
  }

  function animGlow() {
    glowX += (mouseX - glowX) * 0.12
    glowY += (mouseY - glowY) * 0.12
    if (glow) {
      glow.style.transform = `translate(calc(${glowX}px - 50%), calc(${glowY}px - 50%))`
    }
    rafId = requestAnimationFrame(animGlow)
  }

  function init() {
    dot = document.getElementById('cursor-dot')
    glow = document.getElementById('cursor-glow')
    document.addEventListener('mousemove', onMouseMove)
    rafId = requestAnimationFrame(animGlow)
    document.querySelectorAll<HTMLElement>('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', () => glow?.classList.add('hover'))
      el.addEventListener('mouseleave', () => glow?.classList.remove('hover'))
    })
  }

  function cleanup() {
    document.removeEventListener('mousemove', onMouseMove)
    cancelAnimationFrame(rafId)
  }

  if (getCurrentInstance()) {
    onMounted(init)
    onUnmounted(cleanup)
  } else {
    init()
  }
}
