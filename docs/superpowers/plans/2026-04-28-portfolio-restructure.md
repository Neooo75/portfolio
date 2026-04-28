# Portfolio Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 將 `portfolio/index.html`（1224 行單一檔案）遷移至 Vue 3 + Vite + TypeScript + Bootstrap 5，套用 DESIGN.md 黑白設計系統，加入動態文字 + 橫向捲動互動。

**Architecture:** App.vue 持有 CSS scroll-snap 橫向容器（6 個 100vw panel），六個 composable 封裝 canvas/DOM 副作用，七個 component 各負責一個 section。NavBar 懸浮在 fixed 層。

**Tech Stack:** Vue 3 (`<script setup>`), Vite, TypeScript, Bootstrap 5, Vitest, Inter Variable（figmaSans 替代）, JetBrains Mono

---

## 檔案結構總覽

```
portfolio/
├── index.html                          # modify: meta description (bug #6)
├── vite.config.ts                      # create
├── vitest.config.ts                    # create
├── tsconfig.json                       # scaffolded
├── package.json                        # scaffolded + scripts
├── src/
│   ├── main.ts                         # create: import styles + Bootstrap + mount
│   ├── App.vue                         # create: horizontal scroll container
│   ├── assets/styles/
│   │   ├── variables.css               # create: DESIGN.md B&W tokens
│   │   └── global.css                  # create: reset, fonts, layout primitives
│   ├── components/
│   │   ├── NavBar.vue                  # create (bug #4: hamburger)
│   │   ├── HeroSection.vue             # create: gradient + kinetic type + pixel art
│   │   ├── VibeSection.vue             # create: outline heading + terminal
│   │   ├── SkillsSection.vue           # create: B&W cards + tilt
│   │   ├── TimelineSection.vue         # create: scroll reveal alternating
│   │   ├── AboutSection.vue            # create: MBTI + interests B&W
│   │   └── AppFooter.vue               # create (bug #1: dynamic year)
│   └── composables/
│       ├── useCursor.ts                # create (bug #2: transform not left/top)
│       ├── useCursor.test.ts           # create
│       ├── useParticles.ts             # create
│       ├── usePixelArt.ts              # create (bug #3: curious row 32 chars)
│       └── usePixelArt.test.ts         # create
```

---

### Task 1: Scaffold Vite + Vue 3 + TypeScript

**Files:**
- Create: `portfolio/package.json`, `portfolio/vite.config.ts`, `portfolio/tsconfig.json`, `portfolio/src/main.ts`, `portfolio/src/App.vue`

- [ ] **Step 1: 備份舊 index.html**

```bash
cd /Users/neo_7.5/Documents/Neo_AI/portfolio
mv index.html index.html.bak
```

- [ ] **Step 2: Scaffold 專案**

```bash
npm create vite@latest . -- --template vue-ts
```

出現 "Current directory is not empty" 提示時，選 **Ignore files and continue**。

- [ ] **Step 3: 安裝 dependencies**

```bash
npm install
npm install bootstrap@5
npm install --save-dev vitest @vue/test-utils jsdom @vitejs/plugin-vue
```

- [ ] **Step 4: 更新 package.json scripts（加入 test）**

開啟 `package.json`，在 `"scripts"` 加入：

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

- [ ] **Step 5: 驗證 dev server 啟動**

```bash
npm run dev
```

Expected: `http://localhost:5173` 可開啟，顯示預設 Vite + Vue 頁面。

- [ ] **Step 6: Commit**

```bash
git init
git add package.json vite.config.ts tsconfig.json tsconfig.node.json
git commit -m "chore: scaffold Vite + Vue 3 + TypeScript"
```

---

### Task 2: 設定 Vite 別名 + Vitest

**Files:**
- Modify: `portfolio/vite.config.ts`
- Create: `portfolio/vitest.config.ts`

- [ ] **Step 1: 更新 `vite.config.ts`**

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': resolve(__dirname, 'src') },
  },
})
```

- [ ] **Step 2: 建立 `vitest.config.ts`**

```typescript
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
  resolve: {
    alias: { '@': resolve(__dirname, 'src') },
  },
})
```

- [ ] **Step 3: 確認 test 指令可執行**

```bash
npm test
```

Expected: "No test files found"（尚無測試）— 正常。

- [ ] **Step 4: Commit**

```bash
git add vite.config.ts vitest.config.ts
git commit -m "chore: configure Vite path alias and Vitest"
```

---

### Task 3: 設計系統 CSS（DESIGN.md）

**Files:**
- Create: `portfolio/src/assets/styles/variables.css`
- Create: `portfolio/src/assets/styles/global.css`
- Modify: `portfolio/src/main.ts`

- [ ] **Step 1: 建立 `src/assets/styles/variables.css`**

```css
:root {
  /* DESIGN.md B&W system */
  --black: #000000;
  --white: #ffffff;
  --glass-dark: rgba(0, 0, 0, 0.08);
  --glass-light: rgba(255, 255, 255, 0.16);

  /* Hero gradient — 唯一出現色彩的地方 */
  --gradient-hero: linear-gradient(
    135deg,
    #1aff6b 0%,
    #f5e642 30%,
    #7c3aed 65%,
    #ff1f8c 100%
  );

  /* Typography */
  --font-sans: 'Inter', 'SF Pro Display', system-ui, helvetica;
  --font-mono: 'JetBrains Mono', 'SF Mono', menlo, monospace;

  /* Spacing (8px base) */
  --sp-1: 8px;
  --sp-2: 16px;
  --sp-3: 24px;
  --sp-4: 32px;
  --sp-5: 40px;
  --sp-6: 48px;

  /* Border radius */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-pill: 50px;
  --radius-circle: 50%;
}
```

- [ ] **Step 2: 建立 `src/assets/styles/global.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=JetBrains+Mono:wght@400;500;700&display=swap');

*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-feature-settings: "kern" 1;
}

html { font-size: 16px; }

body {
  background: var(--white);
  color: var(--black);
  font-family: var(--font-sans);
  font-weight: 330;
  letter-spacing: -0.14px;
  line-height: 1.45;
  cursor: none;
  overflow: hidden;
}

/* bug #5: cursor:none 只寫在這裡，不在各 component 重複 */
a, button, canvas, [role="button"] { cursor: none; }

/* Cursor */
#cursor-dot {
  position: fixed; top: 0; left: 0;
  width: 8px; height: 8px;
  background: var(--black);
  border-radius: var(--radius-circle);
  pointer-events: none;
  z-index: 9999;
  will-change: transform;
}
#cursor-glow {
  position: fixed; top: 0; left: 0;
  width: 40px; height: 40px;
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: var(--radius-circle);
  pointer-events: none;
  z-index: 9998;
  will-change: transform;
  transition: width 0.25s, height 0.25s;
}
#cursor-glow.hover { width: 60px; height: 60px; }

/* Particle canvas */
#particle-canvas {
  position: fixed; inset: 0;
  pointer-events: none;
  z-index: 1;
  opacity: 0.08;
}

/* Horizontal scroll container */
.scroll-container {
  display: flex;
  width: 100vw;
  height: 100vh;
  overflow-x: scroll;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  position: relative;
  z-index: 2;
  /* hide scrollbar */
  scrollbar-width: none;
}
.scroll-container::-webkit-scrollbar { display: none; }

/* Panel */
.panel {
  min-width: 100vw;
  height: 100vh;
  scroll-snap-align: start;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

/* Pill button (DESIGN.md) */
.btn-pill {
  display: inline-flex;
  align-items: center;
  padding: 8px 18px 10px;
  border-radius: var(--radius-pill);
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 400;
  letter-spacing: -0.14px;
  text-decoration: none;
  border: none;
  cursor: none;
  transition: opacity 0.2s, transform 0.2s;
}
.btn-pill:hover { transform: translateY(-1px); opacity: 0.85; }
.btn-pill:focus { outline: dashed 2px var(--black); outline-offset: 3px; }
.btn-pill-black { background: var(--black); color: var(--white); }
.btn-pill-white { background: var(--white); color: var(--black); border: 1px solid rgba(0,0,0,0.15); }

/* Mono label (DESIGN.md: uppercase, positive letter-spacing) */
.mono-label {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.54em;
  text-transform: uppercase;
}

/* Section heading */
.section-heading {
  font-family: var(--font-sans);
  font-size: clamp(40px, 5vw, 64px);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -0.96px;
}

/* Dot indicator */
.dot-indicator {
  position: fixed;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 100;
}
.dot-indicator .dot {
  width: 6px; height: 6px;
  border-radius: var(--radius-circle);
  background: rgba(0,0,0,0.2);
  border: none;
  padding: 0;
  cursor: none;
  transition: background 0.3s, transform 0.3s;
}
.dot-indicator .dot.active {
  background: var(--black);
  transform: scale(1.5);
}

/* Scroll reveal */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.visible { opacity: 1; transform: none; }

/* Keyframes */
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: none; }
}
@keyframes slideRight {
  0%, 100% { transform: translateX(0); opacity: 0.4; }
  50%       { transform: translateX(5px); opacity: 1; }
}
```

- [ ] **Step 3: 更新 `src/main.ts`**

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './assets/styles/variables.css'
import './assets/styles/global.css'

createApp(App).mount('#app')
```

- [ ] **Step 4: 驗證樣式載入**

```bash
npm run dev
```

Expected: 頁面背景為白色，Google Fonts 在 Network tab 可見。

- [ ] **Step 5: Commit**

```bash
git add src/assets/ src/main.ts
git commit -m "feat: DESIGN.md B&W design system — variables + global CSS"
```

---

### Task 4: useCursor composable（Bug Fix #2）

**Files:**
- Create: `portfolio/src/composables/useCursor.ts`
- Create: `portfolio/src/composables/useCursor.test.ts`

- [ ] **Step 1: 寫失敗測試**

```typescript
// src/composables/useCursor.test.ts
import { describe, it, expect, beforeEach } from 'vitest'

describe('useCursor', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="cursor-dot"></div>
      <div id="cursor-glow"></div>
    `
  })

  it('moves cursor-dot with transform, not left/top', async () => {
    const { useCursor } = await import('./useCursor')
    useCursor()

    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 120, clientY: 240 }))

    const dot = document.getElementById('cursor-dot')!
    expect(dot.style.left).toBe('')
    expect(dot.style.top).toBe('')
    expect(dot.style.transform).toContain('translate')
  })
})
```

- [ ] **Step 2: 確認測試失敗**

```bash
npm test
```

Expected: FAIL — `useCursor` not defined。

- [ ] **Step 3: 建立 `src/composables/useCursor.ts`**

```typescript
import { onMounted, onUnmounted } from 'vue'

export function useCursor() {
  let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0
  let rafId = 0
  let dot: HTMLElement | null = null
  let glow: HTMLElement | null = null

  function onMouseMove(e: MouseEvent) {
    mouseX = e.clientX
    mouseY = e.clientY
    if (dot) {
      dot.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`
    }
  }

  function animGlow() {
    glowX += (mouseX - glowX) * 0.12
    glowY += (mouseY - glowY) * 0.12
    if (glow) {
      glow.style.transform = `translate(calc(${glowX}px - 50%), calc(${glowY}px - 50%))`
    }
    rafId = requestAnimationFrame(animGlow)
  }

  onMounted(() => {
    dot = document.getElementById('cursor-dot')
    glow = document.getElementById('cursor-glow')
    document.addEventListener('mousemove', onMouseMove)
    rafId = requestAnimationFrame(animGlow)

    document.querySelectorAll<HTMLElement>('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', () => glow?.classList.add('hover'))
      el.addEventListener('mouseleave', () => glow?.classList.remove('hover'))
    })
  })

  onUnmounted(() => {
    document.removeEventListener('mousemove', onMouseMove)
    cancelAnimationFrame(rafId)
  })
}
```

- [ ] **Step 4: 確認測試通過**

```bash
npm test
```

Expected: PASS。

- [ ] **Step 5: Commit**

```bash
git add src/composables/useCursor.ts src/composables/useCursor.test.ts
git commit -m "feat: useCursor with transform (fixes layout reflow bug #2)"
```

---

### Task 5: useParticles composable

**Files:**
- Create: `portfolio/src/composables/useParticles.ts`

- [ ] **Step 1: 建立 `src/composables/useParticles.ts`**

```typescript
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
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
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
```

- [ ] **Step 2: Commit**

```bash
git add src/composables/useParticles.ts
git commit -m "feat: useParticles composable (B&W particles)"
```

---

### Task 6: usePixelArt composable（Bug Fix #3）

**Files:**
- Create: `portfolio/src/composables/usePixelArt.ts`
- Create: `portfolio/src/composables/usePixelArt.test.ts`

- [ ] **Step 1: 寫失敗測試**

```typescript
// src/composables/usePixelArt.test.ts
import { describe, it, expect } from 'vitest'
import { SP } from './usePixelArt'

describe('sprite data integrity', () => {
  it('每個狀態有 32 rows', () => {
    for (const [state, rows] of Object.entries(SP)) {
      expect(rows.length, `${state} should have 32 rows`).toBe(32)
    }
  })

  it('每個 row 是 32 字元', () => {
    for (const [state, rows] of Object.entries(SP)) {
      rows.forEach((row, i) => {
        expect(row.length, `${state}[${i}] should be 32 chars`).toBe(32)
      })
    }
  })
})
```

- [ ] **Step 2: 確認測試失敗**

```bash
npm test
```

Expected: FAIL — `SP` not defined。

- [ ] **Step 3: 建立 `src/composables/usePixelArt.ts`**

注意：`curious` 狀態第 10 行（index 10）原本 33 字元，修正為 32 字元（移除末尾多餘 `_`）。

```typescript
import { onMounted, onUnmounted, ref } from 'vue'

export type PixelState = 'idle' | 'blink' | 'excited' | 'curious' | 'focused' | 'sleeping'

// B&W 色彩對應
const C: Record<string, string | null> = {
  _: null,
  S: '#c8b49a', // skin warm gray
  H: '#1a1a1a', // hair dark
  E: '#000000', // eye
  W: '#ffffff', // white
  C: '#000000', // accent → black
  P: '#444444', // purple → dark gray
  G: '#333333', // green → dark gray
  B: '#222222', // body
  Z: '#999999', // zzz gray
  O: '#555555', // orange → gray
}

// 每個 state 必須是 32 rows × 32 chars
export const SP: Record<PixelState, string[]> = {
  idle: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSEE__SSEE_SH_________',
    '_________HSSWWSSSWWSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________CBBBBBBBBBBC__________',
    '___________CBBBBBBBC____________',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '__________BBBB____BBBB__________',
    '_________BBBBB____BBBBB_________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  blink: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSHH__SSHH_SH_________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________CBBBBBBBBBBC__________',
    '___________CBBBBBBBC____________',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '__________BBBB____BBBB__________',
    '_________BBBBB____BBBBB_________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  excited: [
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSEE__SSEE_SH_________',
    '_________HSSWWSSSWWSSH__________',
    '_________HSSSSWWWWSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________CBBBBBBBBBBC__________',
    '___________CBBBBBBBC____________',
    '____________BB____BB____________',
    '___________BB______BB___________',
    '__________BB________BB__________',
    'OOOO___________________________O',
    '________________________________',
    '_OOO____________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  curious: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSEE___SEE__SH_________',
    '_________HSWW___SWW_SSH_________', // bug #3 fixed: 原本 33 chars，移除末尾 _
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________CBBBBBBBBBBC__________',
    '___________CBBBBBBBC____________',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '__________BBBB____BBBB__________',
    '_________BBBBB____BBBBB_________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  focused: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSHH__SSHH_SH_________',
    '_________HSSWW__SSWW_SH_________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________GBBBBBBG_____________',
    '__________GBBBBBBBBBG___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________GBBBBBBBBBG___________',
    '___________GBBBBBBG_____________',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '__________BBBB____BBBB__________',
    '_________BBBBB____BBBBB_________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  sleeping: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSHH__SSHH_SH_________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '__________BBBBBBBBBBB___________',
    '__________BBBBBBBBBBB___________',
    '___________CBBBBBBBBC___________',
    '________________________________',
    '________________________ZZ______',
    '_______________________ZZZ______',
    '________________________ZZZZ____',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
}

export function usePixelArt(canvasId = 'pixel-canvas') {
  const pixelState = ref<PixelState>('idle')
  const SZ = 6
  let pc: HTMLCanvasElement | null = null
  let pctx: CanvasRenderingContext2D | null = null
  let frame = 0
  let rafId = 0
  let sleepTO: ReturnType<typeof setTimeout> | null = null
  let stateLabel: HTMLElement | null = null

  function drawSprite(name: PixelState) {
    if (!pctx || !pc) return
    pctx.clearRect(0, 0, pc.width, pc.height)
    const rows = SP[name]
    if (!rows) return
    for (let r = 0; r < 32; r++) {
      const row = rows[r] ?? ''
      for (let c = 0; c < 32; c++) {
        const color = C[row[c] ?? '_']
        if (!color) continue
        pctx.fillStyle = color
        pctx.fillRect(c * SZ, r * SZ, SZ, SZ)
      }
    }
  }

  function setPixelState(s: PixelState) {
    pixelState.value = s
    if (stateLabel) stateLabel.textContent = `[ ${s} ]`
    if (sleepTO) clearTimeout(sleepTO)
    if (s !== 'sleeping' && s !== 'excited') {
      sleepTO = setTimeout(() => setPixelState('sleeping'), 4000)
    }
  }

  function animate() {
    frame++
    drawSprite(pixelState.value === 'idle' && frame % 180 < 6 ? 'blink' : pixelState.value)
    rafId = requestAnimationFrame(animate)
  }

  onMounted(() => {
    pc = document.getElementById(canvasId) as HTMLCanvasElement
    if (!pc) return
    pctx = pc.getContext('2d')
    stateLabel = document.getElementById('pixel-state-text')
    setPixelState('idle')
    rafId = requestAnimationFrame(animate)
  })

  onUnmounted(() => {
    cancelAnimationFrame(rafId)
    if (sleepTO) clearTimeout(sleepTO)
  })

  return { setPixelState, pixelState }
}
```

- [ ] **Step 4: 確認測試通過**

```bash
npm test
```

Expected: PASS — 所有 state 32 rows，所有 row 32 chars。

- [ ] **Step 5: Commit**

```bash
git add src/composables/usePixelArt.ts src/composables/usePixelArt.test.ts
git commit -m "feat: usePixelArt composable, fix curious state 33-char row (bug #3)"
```

---

### Task 7: 其餘三個 composables

**Files:**
- Create: `portfolio/src/composables/useScrollReveal.ts`
- Create: `portfolio/src/composables/useTerminal.ts`
- Create: `portfolio/src/composables/useCardTilt.ts`

- [ ] **Step 1: 建立 `src/composables/useScrollReveal.ts`**

```typescript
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
```

- [ ] **Step 2: 建立 `src/composables/useTerminal.ts`**

```typescript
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
```

- [ ] **Step 3: 建立 `src/composables/useCardTilt.ts`**

```typescript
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
```

- [ ] **Step 4: Commit**

```bash
git add src/composables/useScrollReveal.ts src/composables/useTerminal.ts src/composables/useCardTilt.ts
git commit -m "feat: useScrollReveal, useTerminal, useCardTilt composables"
```

---

### Task 8: App.vue — 橫向 scroll 容器

**Files:**
- Modify: `portfolio/src/App.vue`

- [ ] **Step 1: 替換 App.vue**

```vue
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
```

- [ ] **Step 2: 驗證 6 個空白 panel 橫向排列**

```bash
npm run dev
```

Expected: 6 個白色 panel 橫向排列，dot indicator 顯示於右側，方向鍵可切換。

- [ ] **Step 3: Commit**

```bash
git add src/App.vue
git commit -m "feat: App.vue horizontal scroll-snap container + dot indicator + keyboard nav"
```

---

### Task 9: NavBar component（Bug Fix #4）

**Files:**
- Create: `portfolio/src/components/NavBar.vue`

- [ ] **Step 1: 建立 `src/components/NavBar.vue`**

```vue
<template>
  <nav class="nav-bar">
    <button class="nav-logo" @click="$emit('go', 0)">
      neo<span class="blink-cur">_</span>
    </button>

    <ul class="nav-links d-none d-md-flex">
      <li v-for="(label, i) in LABELS" :key="i">
        <button
          class="nav-btn mono-label"
          :class="{ active: currentIndex === i }"
          @click="$emit('go', i)"
        >{{ label }}</button>
      </li>
    </ul>

    <!-- Bug #4: Bootstrap hamburger for mobile -->
    <button
      class="hamburger d-flex d-md-none"
      data-bs-toggle="collapse"
      data-bs-target="#mobile-nav"
      aria-controls="mobile-nav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span /><span /><span />
    </button>
  </nav>

  <div id="mobile-nav" class="collapse mobile-menu">
    <ul>
      <li v-for="(label, i) in LABELS" :key="i">
        <button
          class="mono-label mobile-link"
          data-bs-toggle="collapse"
          data-bs-target="#mobile-nav"
          @click="$emit('go', i)"
        >{{ label }}</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
defineProps<{ currentIndex: number; total: number }>()
defineEmits<{ go: [index: number] }>()

const LABELS = ['HERO', 'VIBE', 'SKILLS', 'TIMELINE', 'ABOUT', 'CONTACT']
</script>

<style scoped>
.nav-bar {
  position: fixed; top: 0; left: 0; right: 0;
  z-index: 200;
  padding: 18px 48px;
  display: flex; align-items: center; justify-content: space-between;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.nav-logo {
  font-family: var(--font-mono);
  font-size: 15px; font-weight: 700;
  color: var(--black);
  background: none; border: none;
  letter-spacing: -0.04em;
}
.nav-logo:focus { outline: dashed 2px var(--black); outline-offset: 3px; }
.blink-cur { animation: blink 1.2s step-end infinite; }

.nav-links { list-style: none; display: flex; gap: 28px; margin: 0; padding: 0; }
.nav-btn {
  background: none; border: none;
  font-size: 10px; letter-spacing: 0.15em;
  color: rgba(0, 0, 0, 0.35);
  font-family: var(--font-mono);
  text-transform: uppercase;
  padding: 4px 0;
  transition: color 0.2s;
}
.nav-btn.active, .nav-btn:hover { color: var(--black); }
.nav-btn:focus { outline: dashed 2px var(--black); outline-offset: 3px; }

.hamburger {
  flex-direction: column; gap: 5px; padding: 4px;
  background: none; border: none;
}
.hamburger span {
  display: block; width: 22px; height: 1.5px;
  background: var(--black); border-radius: 2px;
}
.hamburger:focus { outline: dashed 2px var(--black); outline-offset: 3px; }

.mobile-menu {
  position: fixed; top: 61px; left: 0; right: 0;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(12px);
  z-index: 199;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
.mobile-menu ul { list-style: none; padding: 16px 24px; margin: 0; display: flex; flex-direction: column; gap: 4px; }
.mobile-link {
  background: none; border: none; width: 100%; text-align: left;
  font-family: var(--font-mono); font-size: 11px;
  letter-spacing: 0.15em; text-transform: uppercase;
  color: var(--black); padding: 10px 0;
}
.mobile-link:focus { outline: dashed 2px var(--black); outline-offset: 3px; }

@media (max-width: 768px) {
  .nav-bar { padding: 16px 24px; }
}
</style>
```

- [ ] **Step 2: 縮小視窗驗證漢堡選單出現**

在 `npm run dev` 中縮至 < 768px，確認出現漢堡 icon 且可展開。

- [ ] **Step 3: Commit**

```bash
git add src/components/NavBar.vue
git commit -m "feat: NavBar with Bootstrap hamburger mobile nav (bug #4)"
```

---

### Task 10: HeroSection component

**Files:**
- Create: `portfolio/src/components/HeroSection.vue`

- [ ] **Step 1: 建立 `src/components/HeroSection.vue`**

```vue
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
```

- [ ] **Step 2: 驗證 Hero panel**

Expected: gradient overlay 可見，86px 姓名顯示，pill 按鈕，pixel art 角色。

- [ ] **Step 3: Commit**

```bash
git add src/components/HeroSection.vue
git commit -m "feat: HeroSection — gradient, kinetic 86px type, pixel art, pill CTAs"
```

---

### Task 11: VibeSection component

**Files:**
- Create: `portfolio/src/components/VibeSection.vue`

- [ ] **Step 1: 建立 `src/components/VibeSection.vue`**

```vue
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

/* JS-injected terminal lines 需用 :global */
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/VibeSection.vue
git commit -m "feat: VibeSection — outline kinetic heading + terminal animation"
```

---

### Task 12: SkillsSection component

**Files:**
- Create: `portfolio/src/components/SkillsSection.vue`

- [ ] **Step 1: 建立 `src/components/SkillsSection.vue`**

```vue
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/SkillsSection.vue
git commit -m "feat: SkillsSection — B&W cards with 3D tilt"
```

---

### Task 13: TimelineSection component

**Files:**
- Create: `portfolio/src/components/TimelineSection.vue`

- [ ] **Step 1: 建立 `src/components/TimelineSection.vue`**

```vue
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/TimelineSection.vue
git commit -m "feat: TimelineSection — B&W alternating timeline with scroll reveal"
```

---

### Task 14: AboutSection component

**Files:**
- Create: `portfolio/src/components/AboutSection.vue`

- [ ] **Step 1: 建立 `src/components/AboutSection.vue`**

```vue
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/AboutSection.vue
git commit -m "feat: AboutSection — B&W MBTI card + interest cards"
```

---

### Task 15: AppFooter component（Bug Fix #1）

**Files:**
- Create: `portfolio/src/components/AppFooter.vue`

- [ ] **Step 1: 建立 `src/components/AppFooter.vue`**

```vue
<template>
  <section class="footer">
    <div class="footer-inner">
      <p class="mono-label" style="color:rgba(255,255,255,0.35)">// Let's build something</p>
      <h2 class="footer-heading">Say Hello.</h2>
      <a href="mailto:n070514@gmail.com" class="footer-email">n070514@gmail.com</a>
      <p class="mono-label footer-copy" style="color:rgba(255,255,255,0.3)">
        © {{ year }} Neo Chang · Built with Vibe Coding ✦ Claude
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
// bug #1: dynamic year
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  width: 100%; height: 100%;
  background: var(--black); color: var(--white);
  display: flex; align-items: center; justify-content: center; padding-top: 72px;
}
.footer-inner {
  max-width: 600px; width: 100%; padding: 0 48px;
  display: flex; flex-direction: column; align-items: center; text-align: center; gap: 20px;
}
.footer-heading {
  font-size: clamp(60px, 9vw, 96px);
  font-weight: 400; line-height: 1.0; letter-spacing: -1.72px; color: var(--white);
}
.footer-email {
  font-family: var(--font-mono); font-size: 15px; color: var(--white);
  text-decoration: none; border-bottom: 1px solid rgba(255,255,255,0.25); padding-bottom: 2px;
  transition: border-color 0.2s;
}
.footer-email:hover { border-color: var(--white); }
.footer-email:focus { outline: dashed 2px var(--white); outline-offset: 4px; }
.footer-copy { margin-top: 24px; }
</style>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/AppFooter.vue
git commit -m "feat: AppFooter — dynamic year (bug #1), large kinetic heading"
```

---

### Task 16: index.html（Bug Fixes #5, #6）

**Files:**
- Modify: `portfolio/index.html`

- [ ] **Step 1: 更新 `index.html`**

```html
<!DOCTYPE html>
<html lang="zh-TW">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Neo Chang（張宸奕）前端工程師 × Data Enthusiast × AI Explorer 的 Portfolio" />
    <title>Neo Chang — Portfolio</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

Bug #5（`.btn` 重複 `cursor:none`）不需要特別處理：新架構不使用 `.btn` class，`cursor:none` 已統一在 `global.css` 的 `a, button, canvas, [role="button"]` 規則。

- [ ] **Step 2: Commit**

```bash
git add index.html
git commit -m "fix: meta description (bug #6); redundant cursor:none removed by new arch (bug #5)"
```

---

### Task 17: 最終驗證

- [ ] **Step 1: 執行所有測試**

```bash
npm test
```

Expected: 所有測試 PASS（useCursor transform 測試 + usePixelArt sprite integrity 測試）。

- [ ] **Step 2: 啟動 dev server，逐一確認 6 個 panel**

```bash
npm run dev
```

| Panel | 確認項目 |
|-------|---------|
| 1 Hero | gradient overlay、86px 姓名、pill 按鈕、pixel art 角色、scroll hint 箭頭 |
| 2 Vibe | 黑底、outline 文字標題、terminal 動畫（捲到才觸發） |
| 3 Skills | 白底、4 張 B&W 卡片、hover 3D 傾斜 |
| 4 Timeline | 黑底、左右交替卡片、slide-in 動畫 |
| 5 About | 白底、MBTI 卡片、3 張興趣卡 |
| 6 Footer | 黑底、大字 "Say Hello."、當前年份正確 |

- [ ] **Step 3: 驗證各 bug 修復**

```
Bug #1: Footer 顯示當前年份（非 2024）
Bug #2: DevTools → cursor-dot 的 Computed Style → transform 有值，left/top 為 0px
Bug #3: npm test PASS（curious row 32 chars）
Bug #4: 縮至 < 768px 出現漢堡選單，點擊可展開導航
Bug #5: 無 .btn class，cursor:none 只在 global.css 一處
Bug #6: <head> 有 meta[name="description"]
```

- [ ] **Step 4: Production build 無錯誤**

```bash
npm run build
```

Expected: 無 TypeScript 錯誤，`dist/` 生成。

- [ ] **Step 5: 最終 commit**

```bash
git add -A
git commit -m "feat: portfolio restructure complete — Vue 3 + Vite + TS + B&W DESIGN.md system"
```

---

## Self-Review

**Spec coverage:**
- ✅ Vue 3 + Vite + TypeScript + Bootstrap 5
- ✅ DESIGN.md B&W（variables.css / global.css，黑白 UI，gradient 只在 hero）
- ✅ figmaSans → Inter（fallback 依 DESIGN.md 規格）
- ✅ Pill 按鈕 50px radius + dashed focus outline
- ✅ 負字距 body，正字距 mono label
- ✅ 動態文字（hero-name 86px、vibe outline text）
- ✅ 橫向 scroll-snap + dot indicator + 鍵盤導航
- ✅ Scroll-driven reveal（IntersectionObserver）
- ✅ Bug #1 動態年份（Task 15）
- ✅ Bug #2 cursor transform（Task 4，TDD 驗證）
- ✅ Bug #3 curious row 32 chars（Task 6，TDD 驗證）
- ✅ Bug #4 漢堡選單（Task 9）
- ✅ Bug #5 cursor:none 不重複（Task 16）
- ✅ Bug #6 meta description（Task 16）

**Placeholder scan:** 無 TBD / TODO。

**Type consistency:**
- `PixelState` 從 `usePixelArt.ts` export，`HeroSection.vue` import 後呼叫 `setPixelState(s: PixelState)` — 一致
- `TerminalLine` 從 `useTerminal.ts` export — 一致
- `NavBar` emit `go: [index: number]`，`App.vue` 的 `scrollTo(i: number)` 接收 — 一致
