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
