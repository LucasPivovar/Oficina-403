<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import BrandLogo from './BrandLogo.vue'

const visible = ref(true)
const fading = ref(false)

let fadeTimer = null
let hideTimer = null

function finishLoading() {
  if (fading.value) return
  fading.value = true
  document.body.style.overflow = ''
  hideTimer = window.setTimeout(() => {
    visible.value = false
  }, 380)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    visible.value = false
    return
  }

  document.body.style.overflow = 'hidden'
  fadeTimer = window.setTimeout(finishLoading, 650)
})

onUnmounted(() => {
  document.body.style.overflow = ''
  if (fadeTimer) clearTimeout(fadeTimer)
  if (hideTimer) clearTimeout(hideTimer)
})
</script>

<template>
  <div
    v-if="visible"
    class="loader"
    :class="{ 'loader--fading': fading }"
    role="status"
    aria-label="Carregando Oficina 043"
  >
    <div class="loader__inner">
      <BrandLogo />
      <div class="loader__track" aria-hidden="true">
        <div class="loader__bar" />
      </div>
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
  transition: opacity 0.38s ease, visibility 0.38s ease;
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
  gap: 20px;
  animation: fadeIn 0.3s ease forwards;
}

.loader__track {
  width: 112px;
  height: 2px;
  background-color: rgba(255, 255, 255, 0.12);
  border-radius: 99px;
  overflow: hidden;
  position: relative;
}

.loader__bar {
  position: absolute;
  inset-block: 0;
  left: -45%;
  width: 45%;
  background-color: var(--gold);
  border-radius: 99px;
  animation: sweep 0.9s ease-in-out infinite;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes sweep {
  0% {
    left: -45%;
  }
  100% {
    left: 100%;
  }
}
</style>
