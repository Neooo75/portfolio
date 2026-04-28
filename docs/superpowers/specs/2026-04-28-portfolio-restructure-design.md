# Portfolio 專案重構設計文件

**日期：** 2026-04-28
**技術棧：** Vue 3 + Vite + TypeScript + Bootstrap 5

---

## 目標

將現有的單一 `index.html`（1224 行，CSS/JS 全部內嵌）重構為標準 Vue 3 + Vite 專案架構，同時：
- 修復已知 bug
- 換成 DESIGN.md 設計系統（Figma 風格 B&W）
- 改用動態文字 + 橫向捲動 + Scroll-driven 互動模式

---

## 設計系統（來自 DESIGN.md）

### 配色
| 角色 | 色值 |
|------|------|
| 所有 UI chrome | Pure Black `#000000` + Pure White `#ffffff` |
| Hero gradient（唯一出現色彩的地方） | electric green / bright yellow / deep purple / hot pink |
| Glass Dark | `rgba(0,0,0,0.08)` |
| Glass Light | `rgba(255,255,255,0.16)` |

> UI 介面層嚴格黑白，顏色只出現在 hero gradient 和 pixel art 角色（作為「產品內容」角色）

### 字體
| 用途 | 字體 | 字重 | 字距 |
|------|------|------|------|
| Display / Hero | figmaSans | 400 | -1.72px |
| Section Heading | figmaSans | 400 | -0.96px |
| Sub-heading | figmaSans | 540 | -0.26px |
| Body | figmaSans | 330–450 | -0.1px ~ -0.14px |
| Mono Label | figmaMono | 400 | +0.54px（uppercase） |

- figmaSans fallback: `SF Pro Display, system-ui, helvetica`
- figmaMono fallback: `SF Mono, menlo`
- 全局啟用 OpenType `"kern"` 特性

### 元件規格
- **Pill 按鈕**：radius 50px，focus: `dashed 2px #000`
- **圓形 icon 按鈕**：radius 50%
- **卡片**：純白背景，radius 8px
- **間距 base unit**：8px

---

## 互動模式（ENTP × 動態文字）

### 核心體驗
**動態文字（Kinetic Typography）+ Scroll-driven + 橫向捲動**

每個 section 的進入方式：
1. **Hero**：巨大文字（86px figmaSans）從不同方向飛入，配合 hero gradient 背景
2. **各 Section**：橫向捲動觸發頁面切換，scroll position 直接驅動文字動畫
3. **文字作為導航**：section 標題本身是可點擊的導航入口，不依賴傳統 navbar

### 導航設計（非傳統）
- Navbar 保持最小化（logo + 漢堡選單備援）
- 主要導航透過「大字標題可點擊」進入各頁
- 側邊有 dot indicator 顯示目前 section（配合橫向捲動）
- 行動裝置：Bootstrap navbar-toggler 漢堡選單

### Scroll 行為
- 使用 CSS `scroll-snap-type: x mandatory` 實現橫向 section snap
- Scroll-driven animations 用 `animation-timeline: scroll()` 或 GSAP ScrollTrigger
- 每個 section 佔 `100vw × 100vh`

---

## 專案結構

```
portfolio/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
├── src/
│   ├── main.ts
│   ├── App.vue
│   ├── assets/
│   │   └── styles/
│   │       ├── variables.css      # DESIGN.md token（B&W + gradient）
│   │       └── global.css         # reset、figmaSans 載入、body、keyframes
│   ├── components/
│   │   ├── NavBar.vue             # 最小化 navbar + 漢堡選單備援
│   │   ├── HeroSection.vue        # gradient hero + 巨大動態文字 + pixel art
│   │   ├── VibeSection.vue        # kinetic type + terminal（保留）
│   │   ├── SkillsSection.vue      # B&W 技能卡片
│   │   ├── TimelineSection.vue    # scroll-driven 時間軸
│   │   ├── AboutSection.vue       # MBTI + 興趣卡片（B&W 重設計）
│   │   └── AppFooter.vue          # email + 動態年份
│   └── composables/
│       ├── useCursor.ts           # 游標追蹤（改用 transform）
│       ├── useParticles.ts        # 粒子 canvas（保留）
│       ├── usePixelArt.ts         # pixel art 角色狀態機
│       ├── useScrollReveal.ts     # IntersectionObserver
│       ├── useTerminal.ts         # terminal 動畫
│       └── useCardTilt.ts         # 3D 卡片傾斜
```

---

## 各組件責任

| 組件 | 責任 | 使用的 composable |
|------|------|-------------------|
| `App.vue` | 橫向 scroll 容器，組裝所有 section | useCursor, useParticles |
| `NavBar.vue` | 最小化 logo + 備援漢堡選單 | — |
| `HeroSection.vue` | gradient 背景、86px 動態文字、CTA pill 按鈕、pixel art | usePixelArt |
| `VibeSection.vue` | 動態文字標題 + terminal 動畫 | useTerminal |
| `SkillsSection.vue` | B&W 技能卡片 + 3D 傾斜 | useCardTilt, useScrollReveal |
| `TimelineSection.vue` | scroll-driven 時間軸動畫 | useScrollReveal |
| `AboutSection.vue` | MBTI + 興趣卡片（B&W 重設計） | useScrollReveal |
| `AppFooter.vue` | email + `new Date().getFullYear()` | — |

---

## Bug 修復清單

| # | 問題 | 修法 |
|---|------|------|
| 1 | 版權年份寫死 `2024` | `AppFooter.vue` 用 `new Date().getFullYear()` |
| 2 | 游標 JS 更新 `left`/`top` 觸發 layout reflow | `useCursor.ts` 改用 `transform: translate()` |
| 3 | `curious` 狀態 pixel map 第 10 行 33 字元 | `usePixelArt.ts` 刪掉末尾多餘 `_` |
| 4 | 手機導航消失無替代 | `NavBar.vue` 使用 Bootstrap `navbar-toggler` |
| 5 | `.btn` 重複設 `cursor: none` | 從 `global.css` 中移除 |
| 6 | 無 `<meta name="description">` | `index.html` 補上 SEO meta |

---

## 成功標準

1. `npm run dev` 可正常啟動，視覺風格符合 DESIGN.md B&W 系統
2. Hero section 呈現 gradient 背景 + 86px 動態文字
3. 橫向捲動 + scroll-driven 動畫正常運作
4. 行動裝置（< 560px）可透過漢堡選單導航
5. 六個 bug 全部修復
6. 專案結構符合 Vue 3 + Vite 慣例
