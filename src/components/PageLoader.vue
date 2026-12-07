<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import BrandLogo from './BrandLogo.vue'

const visible = ref(true)
const fading = ref(false)
const progress = ref(0)

let rafId = null
let maxTimer = null
let hideTimer = null

function finishLoading() {
  if (fading.value) return
  progress.value = 100
  fading.value = true
  document.body.style.overflow = ''
  hideTimer = window.setTimeout(() => {
    visible.value = false
  }, 450)
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    visible.value = false
    return
  }

  document.body.style.overflow = 'hidden'
  const start = performance.now()
  const duration = 900

  const tick = (now) => {
    const elapsed = now - start
    const ratio = Math.min(1, elapsed / duration)
    // Curva suave desacelerada
    progress.value = Math.round((1 - Math.pow(1 - ratio, 3)) * 100)

    if (ratio < 1) {
      rafId = requestAnimationFrame(tick)
    } else {
      finishLoading()
    }
  }

  rafId = requestAnimationFrame(tick)
  maxTimer = window.setTimeout(finishLoading, 1600)
})

onUnmounted(() => {
  document.body.style.overflow = ''
  if (rafId) cancelAnimationFrame(rafId)
  if (maxTimer) clearTimeout(maxTimer)
  if (hideTimer) clearTimeout(hideTimer)
})
</script>

<template>
  <div
    v-if="visible"
    class="loader"
    :class="{ 'loader--fading': fading }"
    role="status"
    aria-live="polite"
    aria-label="Carregando Oficina 043"
  >
    <div class="loader__inner">
      <BrandLogo show-slogan />

      <div class="loader__bar-wrap" aria-hidden="true">
        <div class="loader__bar-fill" :style="{ width: progress + '%' }" />
      </div>

      <span class="loader__percent">{{ progress }}%</span>
    </div>
  </div>
</template>

<style scoped>
.loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: #0b0c0f;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  transition: opacity 0.45s ease, visibility 0.45s ease;
}

.loader--fading {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.loader__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  width: min(260px, 80vw);
  animation: loaderIn 0.4s ease forwards;
}

@keyframes loaderIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.loader__bar-wrap {
  width: 100%;
  height: 2px;
  background-color: rgba(255, 255, 255, 0.12);
  border-radius: 99px;
  overflow: hidden;
}

.loader__bar-fill {
  height: 100%;
  background-color: var(--gold);
  transition: width 0.08s linear;
}

.loader__percent {
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--text-muted);
}
</style>
