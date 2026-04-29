<template>
  <section class="skills">
    <div class="skills-inner">
      <p class="mono-label reveal" style="color:rgba(0,0,0,0.4)">// Tech Stack</p>
      <h2 class="section-heading reveal" style="margin-bottom:40px">Skills &amp;<br>Tools</h2>
      <div class="skills-grid">
        <div
          v-for="card in CARDS" :key="card.title"
          class="skill-card reveal" data-tilt data-hover
        >
          <div class="card-icon">{{ card.icon }}</div>
          <p class="card-title">{{ card.title }}</p>
          <div class="card-tags">
            <span v-for="tag in card.tags" :key="tag" class="skill-tag mono-label">{{ tag }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useScrollReveal } from '../composables/useScrollReveal'
import { useCardTilt } from '../composables/useCardTilt'

useScrollReveal()
useCardTilt()

const CARDS = [
  { icon: '🌐', title: 'Frontend Development', tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue'] },
  { icon: '📊', title: 'Data & Statistics',    tags: ['R', 'Statistical Analysis', 'ggplot2', 'R Markdown'] },
  { icon: '⚙️', title: 'Workflow Automation',  tags: ['n8n', 'API Integration', 'Webhook', 'Automation'] },
  { icon: '🤖', title: 'AI & Vibe Coding',     tags: ['Claude', 'Cursor', 'Prompt Engineering', 'Vibe Coding'] },
]
</script>

<style scoped>
.skills {
  width: 100%; height: 100%;
  background: var(--white);
  display: flex; align-items: center; padding-top: 72px;
}
.skills-inner { max-width: 1100px; margin: 0 auto; padding: 0 48px; width: 100%; }
.skills-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }

.skill-card {
  background: var(--white);
  border: 1px solid rgba(0,0,0,0.09);
  border-radius: var(--radius-md);
  padding: 26px 28px;
  position: relative; overflow: hidden;
  transform-style: preserve-3d;
  transition: box-shadow 0.3s, transform 0.15s;
  will-change: transform;
}
.skill-card::before {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(0,0,0,0.03), transparent 65%);
  opacity: 0; transition: opacity 0.3s; pointer-events: none;
}
.skill-card:hover::before { opacity: 1; }
.skill-card:hover { box-shadow: 0 16px 48px rgba(0,0,0,0.1); }

.card-icon { font-size: 26px; margin-bottom: 10px; }
.card-title { font-size: 14px; font-weight: 540; letter-spacing: -0.14px; margin-bottom: 14px; }

.card-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.skill-tag {
  font-size: 10px; padding: 3px 10px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(0,0,0,0.12);
  color: rgba(0,0,0,0.5);
  letter-spacing: 0.1em;
}

.reveal { opacity: 0; transform: translateY(20px); }
.reveal.visible { opacity: 1; transform: none; transition: opacity 0.7s ease, transform 0.7s ease; }

@media (max-width: 768px) {
  .skills-grid { grid-template-columns: 1fr; }
  .skills-inner { padding: 0 24px; }
}
</style>
