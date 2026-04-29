import { onMounted, onUnmounted } from 'vue'

export function useCardTilt(selector = '[data-tilt]') {
  function onMove(e: MouseEvent) {
    const card = e.currentTarget as HTMLElement
    const r = card.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.style.transform =
      `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(8px)`
    card.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    card.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  function onLeave(e: MouseEvent) {
    (e.currentTarget as HTMLElement).style.transform = ''
  }
  function bind() {
    document.querySelectorAll<HTMLElement>(selector).forEach(el => {
      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', onLeave)
    })
  }
  function unbind() {
    document.querySelectorAll<HTMLElement>(selector).forEach(el => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    })
  }
  onMounted(bind)
  onUnmounted(unbind)
}
