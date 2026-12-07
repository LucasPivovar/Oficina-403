<script setup>
import { Gem, FileCheck2, Clock, UserCheck, CarFront, ArrowRight } from 'lucide-vue-next'
import { diferenciais, buildWhatsAppUrl } from '../data/oficina'

const iconMap = {
  Gem,
  FileCheck2,
  Clock,
  UserCheck
}

const revisaoLink = buildWhatsAppUrl(
  'Olá! Gostaria de agendar uma revisão e reparos preventivos no meu veículo na Oficina 043.'
)
</script>

<template>
  <section id="diferenciais" class="section">
    <div class="container">
      <div class="section-header section-header--center" data-reveal>
        <h2 class="section-title">
          Por que escolher a <span class="text-gold">Oficina 043</span>
        </h2>
        <p class="section-subtitle">
          Mais do que recuperar lataria e pintura, entregamos previsibilidade, atendimento direto
          e um acabamento à altura do seu carro.
        </p>
      </div>

      <div class="pillars-grid">
        <article
          v-for="(item, idx) in diferenciais"
          :key="item.numero"
          class="pillar-card"
          data-reveal
          :data-reveal-delay="(idx % 3) + 1"
        >
          <div class="pillar-card__top">
            <div class="pillar-card__icon">
              <component :is="iconMap[item.icon]" :size="20" />
            </div>
            <span class="pillar-card__num">{{ item.numero }}</span>
          </div>
          <h3>{{ item.titulo }}</h3>
          <p>{{ item.descricao }}</p>
        </article>
      </div>

      <div class="travel-banner" data-reveal>
        <div class="travel-banner__content">
          <div class="travel-banner__icon">
            <CarFront :size="26" />
          </div>
          <div>
            <h3>Vai viajar? Faça os reparos e a revisão antes de pegar a estrada.</h3>
            <p>
              Planeje-se com antecedência e conte com nossa equipe em Santa Felicidade para deixar
              seu carro revisado e pronto.
            </p>
          </div>
        </div>
        <a
          :href="revisaoLink"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--gold travel-banner__btn"
        >
          <span>Agendar avaliação</span>
          <ArrowRight :size="17" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 44px;
}

.pillar-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 28px 24px;
  transition: border-color 0.25s ease, transform 0.25s ease;
}

.pillar-card:hover {
  border-color: var(--gold-border);
  transform: translateY(-3px);
}

.pillar-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.pillar-card__icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background-color: var(--gold-soft);
  border: 1px solid var(--gold-border);
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
}

.pillar-card__num {
  font-family: var(--font-display);
  font-size: 1.55rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.14);
  line-height: 1;
}

.pillar-card h3 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  margin-bottom: 10px;
  color: var(--text-primary);
}

.pillar-card p {
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.65;
}

.travel-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 30px 34px;
  border-radius: var(--radius-lg);
  background-color: var(--bg-surface);
  border: 1px solid var(--gold-border);
}

.travel-banner__content {
  display: flex;
  align-items: center;
  gap: 20px;
}

.travel-banner__icon {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background-color: var(--gold);
  color: #0b0c0f;
  display: flex;
  align-items: center;
  justify-content: center;
}

.travel-banner h3 {
  font-family: var(--font-display);
  font-size: 1.38rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--text-primary);
  line-height: 1.25;
  margin-bottom: 4px;
}

.travel-banner p {
  font-size: 0.92rem;
  color: var(--text-muted);
}

.travel-banner__btn {
  flex-shrink: 0;
}

@media (max-width: 1080px) {
  .pillars-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .travel-banner {
    flex-direction: column;
    align-items: flex-start;
    padding: 26px 22px;
  }
  .travel-banner__content {
    flex-direction: column;
    align-items: flex-start;
  }
  .travel-banner__btn {
    width: 100%;
  }
}

@media (max-width: 600px) {
  .pillars-grid {
    grid-template-columns: 1fr;
  }
}
</style>
