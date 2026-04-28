import { onMounted, onUnmounted } from 'vue'

interface Particle {
  x: number; y: number; vx: number; vy: number
  size: number; alpha: number; burst: boolean; decay?: number
}

export function useParticles(canvasId = 'particle-canvas') {
  let canvas: HTMLCanvasElement | null = null
  let ctx: CanvasRenderingContext2D | null = null
  const particles: Particle[] = []
  let rafId = 0

  function resize() {
    if (!canvas) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }

  function mkBg(): Particle {
    return {
      x: Math.random() * (canvas?.width ?? window.innerWidth),
      y: Math.random() * (canvas?.height ?? window.innerHeight),
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      size: 0.8 + Math.random() * 1.6,
      alpha: 0.15 + Math.random() * 0.25,
      burst: false,
    }
  }

  function mkBurst(x: number, y: number): Particle {
    const a = Math.random() * Math.PI * 2
    const s = 3 + Math.random() * 6
    return {
      x, y,
      vx: Math.cos(a) * s, vy: Math.sin(a) * s,
      size: 2 + Math.random() * 4,
      alpha: 1,
      decay: 0.028 + Math.random() * 0.025,
      burst: true,
    }
  }

  function animate() {
    if (!ctx || !canvas) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]
      p.x += p.vx; p.y += p.vy
      if (p.burst) {
        p.alpha -= p.decay!; p.vy += 0.08
        if (p.alpha <= 0) { particles.splice(i, 1); continue }
      } else {
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
      }
      ctx.save()
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = '#000000'
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
    rafId = requestAnimationFrame(animate)
  }

  function onClickBurst(e: MouseEvent) {
    for (let i = 0; i < 16; i++) particles.push(mkBurst(e.clientX, e.clientY))
  }

  onMounted(() => {
    canvas = document.getElementById(canvasId) as HTMLCanvasElement
    if (!canvas) return
    ctx = canvas.getContext('2d')
    resize()
    window.addEventListener('resize', resize)
    document.addEventListener('click', onClickBurst)
    for (let i = 0; i < 70; i++) particles.push(mkBg())
    rafId = requestAnimationFrame(animate)
  })

  onUnmounted(() => {
    cancelAnimationFrame(rafId)
    window.removeEventListener('resize', resize)
    document.removeEventListener('click', onClickBurst)
  })
}
