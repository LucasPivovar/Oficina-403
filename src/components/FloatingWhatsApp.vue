<script setup>
import { MessageCircle } from 'lucide-vue-next'
import { buildWhatsAppUrl } from '../data/oficina'

const whatsappLink = buildWhatsAppUrl(
  'Olá! Vim pelo site da Oficina 043 e gostaria de um orçamento.'
)
</script>

<template>
  <a
    :href="whatsappLink"
    target="_blank"
    rel="noopener noreferrer"
    class="floating-wa"
    aria-label="Falar com a Oficina 043 pelo WhatsApp"
  >
    <span class="floating-wa__pulse" />
    <MessageCircle :size="24" />
    <span class="floating-wa__label">Orçamento WhatsApp</span>
  </a>
</template>

<style scoped>
.floating-wa {
  position: fixed;
  right: 18px;
  bottom: calc(18px + env(safe-area-inset-bottom, 0px));
  z-index: 90;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 18px;
  border-radius: 999px;
  background-color: #1fa855;
  color: #ffffff;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.floating-wa:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 36px rgba(22, 163, 74, 0.6);
}

.floating-wa__pulse {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  border: 2px solid rgba(37, 211, 102, 0.65);
  animation: pulseRing 2.4s ease-out infinite;
  pointer-events: none;
}

@keyframes pulseRing {
  0% {
    transform: scale(1);
    opacity: 0.75;
  }
  100% {
    transform: scale(1.22);
    opacity: 0;
  }
}

@media (max-width: 640px) {
  .floating-wa {
    padding: 14px;
  }
  .floating-wa__label {
    display: none;
  }
}
</style>
