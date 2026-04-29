<template>
  <div id="cursor-dot" />
  <div id="cursor-glow" />
  <canvas id="particle-canvas" />

  <NavBar :current-index="currentIndex" :total="SECTIONS.length" @go="scrollTo" />

  <div ref="scrollEl" class="scroll-container" @scroll.passive="onScroll">
    <HeroSection class="panel" @go="scrollTo" />
    <VibeSection class="panel" />
    <SkillsSection class="panel" />
    <TimelineSection class="panel" />
    <AboutSection class="panel" />
    <AppFooter class="panel" />
  </div>

  <div class="dot-indicator">
    <button
      v-for="(_, i) in SECTIONS"
      :key="i"
      class="dot"
      :class="{ active: currentIndex === i }"
      :aria-label="`Section ${i + 1}`"
      @click="scrollTo(i)"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import VibeSection from './components/VibeSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import TimelineSection from './components/TimelineSection.vue'
import AboutSection from './components/AboutSection.vue'
import AppFooter from './components/AppFooter.vue'
import { useCursor } from './composables/useCursor'
import { useParticles } from './composables/useParticles'

const SECTIONS = ['hero', 'vibe', 'skills', 'timeline', 'about', 'contact']
const currentIndex = ref(0)
const scrollEl = ref<HTMLElement | null>(null)

useCursor()
useParticles()

function onScroll() {
  if (!scrollEl.value) return
  currentIndex.value = Math.round(scrollEl.value.scrollLeft / window.innerWidth)
}

function scrollTo(i: number) {
  scrollEl.value?.scrollTo({ left: i * window.innerWidth, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentIndex.value < SECTIONS.length - 1)
      scrollTo(currentIndex.value + 1)
    if (e.key === 'ArrowLeft' && currentIndex.value > 0)
      scrollTo(currentIndex.value - 1)
  })
})
</script>
