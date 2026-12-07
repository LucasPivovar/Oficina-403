<script setup>
import { etapasProcesso } from '../data/oficina'
</script>

<template>
  <section id="processo" class="section section--alt">
    <div class="container">
      <div class="section-header section-header--center" data-reveal>
        <h2 class="section-title">
          Como funciona o <span class="text-gold">atendimento</span>
        </h2>
        <p class="section-subtitle">
          Quatro etapas objetivas do primeiro contato até a entrega do veículo.
        </p>
      </div>

      <div class="process-grid">
        <div
          v-for="(etapa, idx) in etapasProcesso"
          :key="etapa.passo"
          class="process-step"
          data-reveal
          :data-reveal-delay="(idx % 3) + 1"
        >
          <div class="process-step__header">
            <span class="process-step__badge">{{ etapa.passo }}</span>
            <span v-if="idx < etapasProcesso.length - 1" class="process-step__line" />
          </div>
          <h3>{{ etapa.titulo }}</h3>
          <p>{{ etapa.descricao }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}

.process-step {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 26px 22px;
  position: relative;
  transition: border-color 0.25s ease;
}

.process-step:hover {
  border-color: var(--gold-border);
}

.process-step__header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}

.process-step__badge {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: var(--gold);
  color: #0b0c0f;
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.process-step__line {
  flex: 1;
  height: 1px;
  background-color: var(--gold-border);
}

.process-step h3 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.process-step p {
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.65;
}

@media (max-width: 980px) {
  .process-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .process-step__line {
    display: none;
  }
}

@media (max-width: 600px) {
  .process-grid {
    grid-template-columns: 1fr;
  }
}
</style>
