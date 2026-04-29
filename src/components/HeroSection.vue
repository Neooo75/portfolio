<template>
  <section class="hero">
    <div class="hero-gradient" />

    <div class="hero-inner">
      <div class="hero-text">
        <p class="mono-label reveal" style="color: rgba(0,0,0,0.4)">// hello world</p>
        <h1 class="hero-name reveal">
          <span class="name-zh">張宸奕</span>
          <span class="name-en">Neo Chang</span>
        </h1>
        <p class="hero-tagline reveal">
          Too lazy to do it twice,<br>so I code it once.
        </p>
        <p class="hero-sub reveal">Frontend Engineer × Data Enthusiast × AI Explorer</p>
        <div class="hero-ctas reveal">
          <button class="btn-pill btn-pill-black" @click="$emit('go', 2)">Explore Work</button>
          <a href="mailto:n070514@gmail.com" class="btn-pill btn-pill-white">Say Hello</a>
        </div>
      </div>

      <div class="pixel-wrap reveal">
        <canvas id="pixel-canvas" width="192" height="192" />
        <p class="mono-label pixel-label" id="pixel-state-text" style="color:rgba(0,0,0,0.3)">[ idle ]</p>
      </div>
    </div>

    <div class="scroll-hint">
      <span class="mono-label" style="color:rgba(0,0,0,0.3)">scroll</span>
      <span class="arrow">→</span>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { usePixelArt } from '../composables/usePixelArt'
import { useScrollReveal } from '../composables/useScrollReveal'

defineEmits<{ go: [index: number] }>()

const { setPixelState } = usePixelArt()
useScrollReveal()

onMounted(() => {
  document.querySelectorAll('[data-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => setPixelState('curious'))
    el.addEventListener('mouseleave', () => setPixelState('idle'))
  })
  document.addEventListener('click', () => {
    setPixelState('excited')
    setTimeout(() => setPixelState('idle'), 700)
  })
})
</script>

<style scoped>
.hero {
  width: 100%; height: 100%;
  background: var(--white);
  display: flex; align-items: center;
  padding-top: 72px; position: relative; overflow: hidden;
}
.hero-gradient {
  position: absolute; inset: 0;
  background: var(--gradient-hero);
  opacity: 0.1; pointer-events: none;
}
.hero-inner {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 80px; align-items: center;
  max-width: 1100px; width: 100%;
  margin: 0 auto; padding: 0 48px;
  position: relative; z-index: 2;
}
.hero-text { display: flex; flex-direction: column; gap: 18px; }
.hero-name {
  font-size: clamp(52px, 7vw, 86px);
  font-weight: 400; line-height: 1.0;
  letter-spacing: -1.72px;
  display: flex; flex-direction: column; gap: 4px;
}
.name-zh { font-weight: 700; }
.name-en { font-weight: 330; color: rgba(0,0,0,0.45); }
.hero-tagline {
  font-size: clamp(15px, 1.8vw, 20px);
  font-weight: 330; letter-spacing: -0.14px; line-height: 1.55;
  color: rgba(0,0,0,0.55);
}
.hero-sub { font-size: 14px; color: rgba(0,0,0,0.4); letter-spacing: -0.1px; }
.hero-ctas { display: flex; gap: 10px; flex-wrap: wrap; }

.pixel-wrap { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.pixel-label { display: block; text-align: center; }

.scroll-hint {
  position: absolute; bottom: 28px; right: 48px;
  display: flex; align-items: center; gap: 10px;
}
.arrow { animation: slideRight 1.6s ease-in-out infinite; font-size: 18px; color: rgba(0,0,0,0.3); }

@media (max-width: 900px) {
  .hero-inner { grid-template-columns: 1fr; text-align: center; gap: 40px; padding: 0 24px; }
  .hero-ctas { justify-content: center; }
  .pixel-wrap { display: none; }
  .scroll-hint { right: 24px; }
}
</style>
