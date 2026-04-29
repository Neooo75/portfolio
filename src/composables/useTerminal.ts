import { onMounted, onUnmounted } from 'vue'

export interface TerminalLine { cls: string; text: string }

export function useTerminal(containerId: string, lines: TerminalLine[], threshold = 0.4) {
  let obs: IntersectionObserver | null = null

  function printNext(container: HTMLElement, idx: number) {
    if (idx >= lines.length) {
      const cur = document.createElement('span')
      cur.className = 'terminal-cursor'
      container.appendChild(cur)
      return
    }
    const { cls, text } = lines[idx]
    const div = document.createElement('div')
    div.className = `terminal-line ${cls}`
    div.textContent = text
    container.appendChild(div)
    requestAnimationFrame(() => div.classList.add('visible'))
    setTimeout(() => printNext(container, idx + 1), 550 + Math.random() * 350)
  }

  onMounted(() => {
    const container = document.getElementById(containerId)
    if (!container) return
    obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        obs!.disconnect()
        setTimeout(() => printNext(container, 0), 400)
      }
    }, { threshold })
    obs.observe(container)
  })

  onUnmounted(() => obs?.disconnect())
}
