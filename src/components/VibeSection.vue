<template>
  <section class="vibe">
    <div class="vibe-inner">
      <div class="vibe-heading">
        <p class="mono-label reveal" style="color:rgba(255,255,255,0.35)">// Philosophy</p>
        <h2 class="section-heading reveal">
          Vibe Coding<br>
          <span class="outline">is my</span><br>
          superpower.
        </h2>
      </div>
      <div class="vibe-body">
        <div class="vibe-text">
          <p class="reveal">Vibe coding 不是「讓 AI 替你寫程式」，而是<strong>用直覺驅動開發</strong>。你知道你想要什麼感覺，AI 知道怎麼把它變成現實。</p>
          <p class="reveal">我的工作方式是：<strong>快速原型 → 即時反饋 → 精準修正</strong>。從一個念頭到一個可互動的 demo，往往只需要幾十分鐘。</p>
          <div class="stack-bar reveal">
            <span class="mono-label" style="color:rgba(255,255,255,0.4)">STACK //</span>
            <span class="stack-val">Claude + Cursor + n8n + 直覺</span>
          </div>
        </div>
        <div class="terminal">
          <div class="t-header">
            <span class="tdot"/><span class="tdot"/><span class="tdot"/>
            <span class="mono-label t-title" style="color:rgba(255,255,255,0.3)">neo@macbook ~ claude</span>
          </div>
          <div class="t-body" id="terminal-body" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useScrollReveal } from '../composables/useScrollReveal'
import { useTerminal } from '../composables/useTerminal'

useScrollReveal()
useTerminal('terminal-body', [
  { cls: 't-comment', text: '# vibe coding session' },
  { cls: 't-user',    text: '❯ neo: 幫我做一個酷炫的 portfolio 網站' },
  { cls: 't-ai',      text: '  Claude: 好的！動態文字 + 橫向捲動？' },
  { cls: 't-user',    text: '❯ neo: 對！要有 pixel art 人物' },
  { cls: 't-ai',      text: '  Claude: 搞定，pixel 狀態機上線…' },
  { cls: 't-code',    text: '  → Hero kinetic type ✓' },
  { cls: 't-code',    text: '  → Horizontal scroll-snap ✓' },
  { cls: 't-code',    text: '  → Pixel Art × 6 states ✓' },
  { cls: 't-user',    text: '❯ neo: 完美！就是這個 vibe 🚀' },
])
</script>

<style scoped>
.vibe {
  width: 100%; height: 100%;
  background: var(--black); color: var(--white);
  display: flex; align-items: center; padding-top: 72px; overflow-y: auto;
}
.vibe-inner { max-width: 1100px; margin: 0 auto; padding: 0 48px; width: 100%; }
.vibe-heading { margin-bottom: 40px; }
.vibe-heading .section-heading { color: var(--white); }
.outline { color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.35); }

.vibe-body { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
.vibe-text { display: flex; flex-direction: column; gap: 14px; }
.vibe-text p { font-size: 15px; color: rgba(255,255,255,0.55); line-height: 1.85; }
.vibe-text strong { color: var(--white); font-weight: 540; }
.stack-bar { display: flex; gap: 12px; align-items: center; padding: 12px 16px; border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-md); margin-top: 4px; }
.stack-val { font-family: var(--font-mono); font-size: 12px; color: rgba(255,255,255,0.7); }

.terminal { background: #080808; border: 1px solid rgba(255,255,255,0.08); border-radius: var(--radius-md); overflow: hidden; }
.t-header { background: #111; padding: 9px 14px; display: flex; align-items: center; gap: 6px; border-bottom: 1px solid rgba(255,255,255,0.05); }
.tdot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.15); }
.t-title { margin-left: 6px; }
.t-body { padding: 16px; min-height: 220px; font-family: var(--font-mono); font-size: 12px; }

:global(.terminal-line) { margin-bottom: 5px; opacity: 0; transform: translateX(-6px); transition: opacity 0.3s, transform 0.3s; line-height: 1.6; }
:global(.terminal-line.visible) { opacity: 1; transform: none; }
:global(.t-user)    { color: rgba(255,255,255,0.85); }
:global(.t-ai)      { color: rgba(255,255,255,0.6); }
:global(.t-comment) { color: rgba(255,255,255,0.28); }
:global(.t-code)    { color: rgba(255,255,255,0.45); }
:global(.terminal-cursor) { display: inline-block; width: 7px; height: 13px; background: rgba(255,255,255,0.6); vertical-align: middle; animation: blink 1s step-end infinite; margin-left: 2px; }

.reveal { opacity: 0; transform: translateY(20px); }
.reveal.visible { opacity: 1; transform: none; transition: opacity 0.7s ease, transform 0.7s ease; }

@media (max-width: 900px) {
  .vibe-body { grid-template-columns: 1fr; }
  .vibe-inner { padding: 0 24px; }
}
</style>
