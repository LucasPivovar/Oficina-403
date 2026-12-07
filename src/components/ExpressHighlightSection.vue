<script setup>
import { ref } from 'vue'
import { CheckCircle2, MessageCircle, MoveHorizontal, Columns2, SlidersHorizontal } from 'lucide-vue-next'
import { buildWhatsAppUrl } from '../data/oficina'

const sliderPos = ref(50)
const viewMode = ref('slider')

const benefits = [
  'Correção de verniz opaco, micro-riscos de lavagem e marcas superficiais',
  'Funilaria express para pequenos amassados e ralados de para-choque',
  'Preserva a originalidade da lataria e valoriza o carro na revenda',
  'Pré-avaliação prática enviando fotos pelo WhatsApp'
]

const expressWhatsapp = buildWhatsAppUrl(
  'Olá! Vi o Antes e Depois no site da Oficina 043 e gostaria de avaliar meu veículo.'
)
</script>

<template>
  <section id="express" class="section section--alt">
    <div class="container express-grid">
      <div class="express-copy" data-reveal>
        <h2 class="section-title">
          Funilaria express e <span class="text-gold">correção de pintura</span>
        </h2>
        <p class="section-subtitle express-copy__text">
          Pequenos danos na lataria, verniz fosco ou riscos no para-choque não exigem dias sem
          carro. Atuamos com precisão na área afetada para devolver o reflexo e o alinhamento
          originais com rapidez.
        </p>

        <ul class="express-list">
          <li v-for="item in benefits" :key="item">
            <CheckCircle2 :size="18" />
            <span>{{ item }}</span>
          </li>
        </ul>

        <div class="express-actions">
          <a
            :href="expressWhatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--gold"
          >
            <MessageCircle :size="18" />
            Avaliar meu carro por foto
          </a>
        </div>
      </div>

      <div class="compare-wrapper" data-reveal data-reveal-delay="2">
        <div class="compare-toolbar">
          <button
            type="button"
            class="compare-mode-btn"
            :class="{ 'compare-mode-btn--active': viewMode === 'slider' }"
            @click="viewMode = 'slider'"
          >
            <SlidersHorizontal :size="15" />
            <span>Deslizar 50/50</span>
          </button>
          <button
            type="button"
            class="compare-mode-btn"
            :class="{ 'compare-mode-btn--active': viewMode === 'split' }"
            @click="viewMode = 'split'"
          >
            <Columns2 :size="15" />
            <span>Ver lado a lado</span>
          </button>
        </div>

        <div class="compare-card">
          <!-- Modo 1: Slider interativo -->
          <div v-if="viewMode === 'slider'" class="compare-stage">
            <img
              src="/images/depois.jpg?v=2"
              alt="Depois da correção técnica de pintura e polimento na Oficina 043"
              class="compare-img"
            />

            <div
              class="compare-before-clip"
              :style="{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }"
            >
              <img
                src="/images/antes.jpg?v=2"
                alt="Antes do serviço: pintura opaca e micro-riscos circulares"
                class="compare-img"
              />
            </div>

            <span class="compare-badge compare-badge--left">Antes</span>
            <span class="compare-badge compare-badge--right">Depois • Oficina 043</span>

            <div class="compare-divider" :style="{ left: sliderPos + '%' }">
              <div class="compare-handle">
                <MoveHorizontal :size="18" />
              </div>
            </div>

            <input
              v-model="sliderPos"
              type="range"
              min="6"
              max="94"
              aria-label="Arraste para comparar Antes e Depois"
              class="compare-range"
            />
          </div>

          <!-- Modo 2: Duas imagens lado a lado -->
          <div v-else class="split-grid">
            <figure class="split-item">
              <img
                src="/images/antes.jpg?v=2"
                alt="Antes: verniz opaco com marcas de lavagem"
              />
              <figcaption class="compare-badge compare-badge--left">Antes</figcaption>
            </figure>
            <figure class="split-item">
              <img
                src="/images/depois.jpg?v=2"
                alt="Depois: brilho profundo e reflexo espelhado"
              />
              <figcaption class="compare-badge compare-badge--right">Depois • 043</figcaption>
            </figure>
          </div>

          <div class="compare-caption">
            <span v-if="viewMode === 'slider'">Arraste o controle para comparar o resultado</span>
            <span v-else>Comparação direta das duas etapas</span>
            <strong>Correção de verniz e espelhamento</strong>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.express-grid {
  display: grid;
  grid-template-columns: 1fr 1.08fr;
  gap: 52px;
  align-items: center;
}

.express-copy,
.compare-wrapper {
  min-width: 0;
}

.express-copy__text {
  margin-bottom: 26px;
}

.express-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 13px;
  margin-bottom: 32px;
}

.express-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.express-list svg {
  color: var(--gold);
  flex-shrink: 0;
  margin-top: 3px;
}

.express-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.compare-toolbar {
  display: inline-flex;
  gap: 6px;
  padding: 5px;
  border-radius: 10px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  margin-bottom: 12px;
}

.compare-mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: 7px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-family: var(--font-display);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.compare-mode-btn--active {
  background-color: var(--gold);
  color: #0b0c0f;
}

.compare-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--gold-border);
  border-radius: var(--radius-lg);
  padding: 12px;
  box-shadow: var(--shadow-card);
}

.compare-stage {
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 10px;
  overflow: hidden;
  user-select: none;
  background-color: #0b0c0f;
}

.compare-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.compare-before-clip {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.split-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.split-item {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  overflow: hidden;
  background-color: #0b0c0f;
}

.split-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.compare-badge {
  position: absolute;
  top: 10px;
  z-index: 3;
  padding: 5px 10px;
  border-radius: 6px;
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.03em;
}

.compare-badge--left {
  left: 10px;
  background-color: rgba(11, 12, 15, 0.86);
  color: var(--text-primary);
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.compare-badge--right {
  right: 10px;
  background-color: var(--gold);
  color: #0b0c0f;
}

.compare-divider {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background-color: var(--gold);
  z-index: 4;
  transform: translateX(-50%);
  pointer-events: none;
}

.compare-handle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background-color: var(--gold);
  color: #0b0c0f;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55);
}

.compare-range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: ew-resize;
  touch-action: pan-y;
  z-index: 5;
}

.compare-caption {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 12px 6px 4px;
  font-size: 0.82rem;
  color: var(--text-muted);
}

.compare-caption strong {
  color: var(--gold);
  font-weight: 600;
}

@media (max-width: 960px) {
  .express-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }
}

@media (max-width: 560px) {
  .express-actions .btn {
    width: 100%;
  }
  .compare-toolbar {
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 100%;
  }
  .compare-mode-btn {
    justify-content: center;
    padding: 9px 10px;
    font-size: 0.8rem;
  }
  .compare-stage {
    aspect-ratio: 4 / 3;
  }
  .split-grid {
    grid-template-columns: 1fr;
  }
  .compare-badge {
    font-size: 0.68rem;
    padding: 4px 8px;
  }
  .compare-caption {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
