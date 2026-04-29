<template>
  <section class="about">
    <div class="about-inner">
      <p class="mono-label reveal" style="color:rgba(0,0,0,0.4)">// About Me</p>
      <h2 class="section-heading reveal" style="margin-bottom:40px">The person<br>behind the code.</h2>
      <div class="about-grid">
        <div class="mbti-card reveal" data-hover>
          <p class="mbti-badge">ENTP</p>
          <p class="mbti-type">辯論家 · The Debater</p>
          <p class="mbti-desc">喜歡挑戰既有框架、腦力激盪各種可能性。對新技術保持旺盛的好奇心，享受用不同角度思考問題，並找到最具創意的解法。不會被「就這樣做」說服。</p>
          <div class="mbti-traits">
            <span v-for="t in TRAITS" :key="t" class="trait mono-label">{{ t }}</span>
          </div>
        </div>
        <div class="interests">
          <div v-for="item in INTERESTS" :key="item.title" class="interest-card reveal" data-hover>
            <span class="emoji">{{ item.emoji }}</span>
            <div>
              <h3 class="int-title">{{ item.title }}</h3>
              <p class="int-desc">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useScrollReveal } from '../composables/useScrollReveal'
useScrollReveal()

const TRAITS = ['好奇心旺盛', '創意思維', '快速原型', '跳躍式聯想', '挑戰假設']
const INTERESTS = [
  { emoji: '🎵', title: '音樂 / 樂器', desc: '聆聽與演奏，音樂是我的另一種程式語言' },
  { emoji: '🏋️', title: '運動 / 健身', desc: '保持活力，讓頭腦持續清晰高效' },
  { emoji: '🤖', title: '科技 / AI 探索', desc: '追蹤最新 AI 工具與趨勢，永遠在學新東西' },
]
</script>

<style scoped>
.about {
  width: 100%; height: 100%;
  background: var(--white);
  display: flex; align-items: center; padding-top: 72px; overflow-y: auto;
}
.about-inner { max-width: 1100px; margin: 0 auto; padding: 0 48px; width: 100%; }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }

.mbti-card {
  border: 1px solid rgba(0,0,0,0.09); border-radius: var(--radius-md); padding: 32px;
  transition: border-color 0.3s, box-shadow 0.3s;
}
.mbti-card:hover { border-color: rgba(0,0,0,0.2); box-shadow: 0 16px 48px rgba(0,0,0,0.07); }
.mbti-badge { font-family: var(--font-mono); font-size: 48px; font-weight: 700; letter-spacing: -0.04em; margin-bottom: 4px; }
.mbti-type { font-size: 17px; font-weight: 540; letter-spacing: -0.26px; margin-bottom: 12px; }
.mbti-desc { font-size: 13px; color: rgba(0,0,0,0.5); line-height: 1.8; margin-bottom: 18px; }
.mbti-traits { display: flex; flex-wrap: wrap; gap: 7px; }
.trait { font-size: 10px; padding: 3px 10px; border-radius: var(--radius-pill); border: 1px solid rgba(0,0,0,0.12); color: rgba(0,0,0,0.45); }

.interests { display: flex; flex-direction: column; gap: 12px; }
.interest-card {
  border: 1px solid rgba(0,0,0,0.09); border-radius: var(--radius-md);
  padding: 18px 20px; display: flex; align-items: center; gap: 14px;
  transition: border-color 0.3s;
}
.interest-card:hover { border-color: rgba(0,0,0,0.2); }
.emoji { font-size: 26px; flex-shrink: 0; }
.int-title { font-size: 13px; font-weight: 540; letter-spacing: -0.14px; margin-bottom: 2px; }
.int-desc { font-size: 12px; color: rgba(0,0,0,0.45); }

.reveal { opacity: 0; transform: translateY(20px); }
.reveal.visible { opacity: 1; transform: none; transition: opacity 0.7s ease, transform 0.7s ease; }

@media (max-width: 768px) {
  .about-grid { grid-template-columns: 1fr; }
  .about-inner { padding: 0 24px; }
}
</style>
