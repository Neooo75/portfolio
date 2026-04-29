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
