import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal(selector = '.reveal') {
  let obs: IntersectionObserver | null = null

  onMounted(() => {
    obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.12 }
    )
    document.querySelectorAll(selector).forEach(el => obs!.observe(el))
  })

  onUnmounted(() => obs?.disconnect())
}
