<script setup>
import { ref, onMounted } from 'vue'
import {
  MessageCircle,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  Clock,
  MapPin
} from 'lucide-vue-next'
import { oficinaConfig, buildWhatsAppUrl } from '../data/oficina'

const videoRef = ref(null)

const whatsappLink = buildWhatsAppUrl(
  'Olá! Gostaria de solicitar um orçamento para meu veículo na Oficina 043.'
)

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.play().catch(() => {})
  }
})

const highlights = [
  { icon: ShieldCheck, label: 'Desde 2020', sub: 'Atuação consolidada em Curitiba' },
  { icon: Sparkles, label: 'Padrão original', sub: 'Cor fiel e verniz de alto brilho' },
  { icon: Clock, label: 'Orçamento ágil', sub: 'Pré-análise rápida por fotos' },
  { icon: MapPin, label: 'Santa Felicidade', sub: 'Av. Fredolin Wolf, 4516' }
]
</script>

<template>
  <section id="inicio" class="hero">
    <!-- Vídeo local em HD de acabamento automotivo -->
    <video
      ref="videoRef"
      class="hero__video"
      :src="oficinaConfig.heroMedia.localVideo"
      :poster="oficinaConfig.heroMedia.posterImage"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
    />

    <!-- Sombreamento sutil para legibilidade do texto -->
    <div class="hero__scrim" />

    <div class="container hero__content">
      <h1 class="hero__title">
        Funilaria, pintura e estética <br class="desktop-br" />
        com <span class="text-gold">padrão de fábrica.</span>
      </h1>

      <p class="hero__subtitle">
        Na Oficina 043, cada veículo recebe atenção técnica do início ao fim — da funilaria e
        pintura automotiva até reparos express, polimento e revisão em Santa Felicidade.
      </p>

      <div class="hero__actions">
        <a
          :href="whatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--gold"
        >
          <MessageCircle :size="18" />
          Solicitar orçamento no WhatsApp
        </a>
        <a href="#servicos" class="btn btn--outline">
          Conhecer os serviços
        </a>
      </div>

      <div class="hero__metrics">
        <div v-for="item in highlights" :key="item.label" class="hero__metric-card">
          <div class="hero__metric-icon">
            <component :is="item.icon" :size="19" />
          </div>
          <div class="hero__metric-text">
            <strong>{{ item.label }}</strong>
            <span>{{ item.sub }}</span>
          </div>
        </div>
      </div>
    </div>

    <a href="#servicos" class="hero__scroll" aria-label="Rolar para os serviços">
      <ChevronDown :size="22" />
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: clamp(132px, 15vh, 168px) 0 clamp(76px, 9vh, 96px);
  overflow: hidden;
  background-color: var(--bg-primary);
}

.hero__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.84) contrast(1.06);
  z-index: 0;
}

.hero__scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(
      90deg,
      rgba(11, 12, 15, 0.84) 0%,
      rgba(11, 12, 15, 0.56) 48%,
      rgba(11, 12, 15, 0.16) 100%
    ),
    linear-gradient(
      180deg,
      rgba(11, 12, 15, 0.35) 0%,
      rgba(11, 12, 15, 0.05) 45%,
      rgba(11, 12, 15, 0.94) 100%
    );
}

.hero__content {
  position: relative;
  z-index: 2;
}

.hero__title {
  font-family: var(--font-display);
  font-size: clamp(2.05rem, 6.2vw, 4.35rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.03em;
  max-width: 780px;
  margin-bottom: 20px;
  color: var(--text-primary);
  text-shadow: 0 8px 32px rgba(0, 0, 0, 0.65);
}

.hero__subtitle {
  max-width: 580px;
  font-size: clamp(0.98rem, 1.35vw, 1.12rem);
  color: #e4e8f0;
  line-height: 1.7;
  margin-bottom: 34px;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.7);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: clamp(40px, 5vw, 60px);
}

.hero__metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  max-width: 1040px;
}

.hero__metric-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: var(--radius-md);
  background-color: rgba(15, 17, 23, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(12px);
  min-width: 0;
}

.hero__metric-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background-color: var(--gold-soft);
  border: 1px solid var(--gold-border);
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero__metric-text {
  min-width: 0;
}

.hero__metric-card strong {
  display: block;
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--text-primary);
}

.hero__metric-card span {
  display: block;
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.hero__scroll {
  position: absolute;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  z-index: 3;
  color: var(--gold);
  opacity: 0.9;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, 6px);
  }
}

@media (max-width: 1024px) {
  .hero__metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 108px 0 72px;
  }
  .desktop-br {
    display: none;
  }
  .hero__actions .btn {
    width: 100%;
  }
  .hero__metrics {
    grid-template-columns: 1fr;
  }
  .hero__scroll {
    display: none;
  }
}
</style>
