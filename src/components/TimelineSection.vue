<template>
  <section class="tl-section">
    <div class="tl-inner">
      <p class="mono-label reveal" style="color:rgba(255,255,255,0.35)">// Journey</p>
      <h2 class="section-heading reveal" style="color:var(--white);margin-bottom:40px">Timeline</h2>
      <div class="tl-container">
        <div class="tl-line" />
        <div
          v-for="item in ITEMS" :key="item.title"
          class="tl-row"
        >
          <div class="tl-left">
            <div v-if="item.side === 'left'" class="tl-card" data-hover>
              <p class="mono-label tl-year">{{ item.year }}</p>
              <h3 class="tl-title">{{ item.title }}</h3>
              <p class="tl-sub">{{ item.sub }}</p>
            </div>
          </div>
          <div class="tl-dot-wrap">
            <div class="tl-dot" :style="{ background: item.color }" />
          </div>
          <div class="tl-right">
            <div v-if="item.side === 'right'" class="tl-card" data-hover>
              <p class="mono-label tl-year">{{ item.year }}</p>
              <h3 class="tl-title">{{ item.title }}</h3>
              <p class="tl-sub">{{ item.sub }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'

useScrollReveal()

const ITEMS = [
  { year: '2020 — 2024', title: '逢甲大學', sub: '資訊工程學系 · 雙學士學位\nFeng Chia University, Taiwan', color: '#ffffff', side: 'left' },
  { year: 'Exchange Program', title: 'San Francisco State University', sub: 'SFSU · 雙聯學位\nSan Francisco, California', color: '#aaaaaa', side: 'right' },
  { year: '1 Year Experience', title: '前端工程師', sub: 'Frontend Engineer · 實務工作經驗\nHTML / CSS / JavaScript / React', color: '#cccccc', side: 'left' },
  { year: 'Now', title: 'Vibe Coder · AI Explorer', sub: '用 AI 加速開發，探索下一個可能\nAlways building, always learning.', color: '#ffffff', side: 'right' },
]

onMounted(() => {
  const obs = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
    { threshold: 0.2 }
  )
  document.querySelectorAll('.tl-row').forEach(el => obs.observe(el))
})
</script>

<style scoped>
.tl-section {
  width: 100%; height: 100%;
  background: var(--black); color: var(--white);
  display: flex; align-items: center; padding-top: 72px; overflow-y: auto;
}
.tl-inner { max-width: 1100px; margin: 0 auto; padding: 0 48px; width: 100%; }
.tl-container { position: relative; padding: 10px 0; }
.tl-line {
  position: absolute; left: 50%; top: 0; bottom: 0; width: 1px;
  background: linear-gradient(180deg, transparent, rgba(255,255,255,0.2) 20%, rgba(255,255,255,0.1) 70%, transparent);
  transform: translateX(-50%);
}
.tl-row {
  display: grid; grid-template-columns: 1fr 24px 1fr;
  gap: 32px; align-items: center; margin-bottom: 40px;
  opacity: 0; transition: opacity 0.65s, transform 0.65s;
}
.tl-row:nth-child(odd)  { transform: translateX(-28px); }
.tl-row:nth-child(even) { transform: translateX(28px); }
.tl-row.visible { opacity: 1; transform: none; }

.tl-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: var(--radius-md); padding: 18px 22px;
  transition: border-color 0.3s;
}
.tl-card:hover { border-color: rgba(255,255,255,0.22); }

.tl-dot-wrap { display: flex; align-items: center; justify-content: center; }
.tl-dot { width: 12px; height: 12px; border-radius: 50%; }

.tl-year { color: rgba(255,255,255,0.35); margin-bottom: 5px; font-size: 10px; }
.tl-title { font-size: 14px; font-weight: 540; letter-spacing: -0.14px; margin-bottom: 4px; color: var(--white); }
.tl-sub { font-size: 12px; color: rgba(255,255,255,0.45); line-height: 1.65; white-space: pre-line; }

.reveal { opacity: 0; transform: translateY(20px); }
.reveal.visible { opacity: 1; transform: none; transition: opacity 0.7s ease, transform 0.7s ease; }

@media (max-width: 768px) {
  .tl-line { left: 12px; }
  .tl-row { grid-template-columns: 24px 1fr; }
  .tl-left:empty { display: none; }
  .tl-inner { padding: 0 24px; }
}
</style>
