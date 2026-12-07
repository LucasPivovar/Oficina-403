<script setup>
import {
  Wrench,
  Paintbrush,
  Zap,
  Sparkles,
  ShieldCheck,
  Award,
  Check,
  ArrowUpRight
} from 'lucide-vue-next'
import { servicos, buildWhatsAppUrl, FALLBACK_CAR_IMAGE } from '../data/oficina'

const iconMap = {
  Wrench,
  Paintbrush,
  Zap,
  Sparkles,
  ShieldCheck,
  Award
}

function getServiceLink(titulo) {
  return buildWhatsAppUrl(
    `Olá! Vim pelo site da Oficina 043 e gostaria de um orçamento para: ${titulo}.`
  )
}

function handleImgError(event) {
  if (event.target.src !== FALLBACK_CAR_IMAGE) {
    event.target.src = FALLBACK_CAR_IMAGE
  }
}
</script>

<template>
  <section id="servicos" class="section">
    <div class="container">
      <div class="section-header" data-reveal>
        <h2 class="section-title">
          Serviços pensados para <span class="text-gold">preservar seu veículo</span>
        </h2>
        <p class="section-subtitle">
          Do reparo estrutural e pintura localizada até o polimento técnico e a manutenção
          preventiva, com foco em durabilidade e acabamento fiel ao original.
        </p>
      </div>

      <div class="services-grid">
        <article
          v-for="(item, idx) in servicos"
          :key="item.id"
          class="service-card"
          data-reveal
          :data-reveal-delay="(idx % 3) + 1"
        >
          <div class="service-card__media">
            <img
              :src="item.imagem"
              :alt="item.titulo"
              loading="lazy"
              @error="handleImgError"
            />
            <div class="service-card__icon">
              <component :is="iconMap[item.icon]" :size="19" />
            </div>
          </div>

          <div class="service-card__body">
            <h3>{{ item.titulo }}</h3>
            <p>{{ item.resumo }}</p>

            <ul class="service-card__list">
              <li v-for="destaque in item.destaques" :key="destaque">
                <Check :size="15" />
                <span>{{ destaque }}</span>
              </li>
            </ul>

            <a
              :href="getServiceLink(item.titulo)"
              target="_blank"
              rel="noopener noreferrer"
              class="service-card__link"
            >
              <span>Solicitar orçamento</span>
              <ArrowUpRight :size="16" />
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.service-card {
  display: flex;
  flex-direction: column;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
  min-width: 0;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.service-card:hover {
  transform: translateY(-4px);
  border-color: var(--gold-border);
  box-shadow: var(--shadow-card);
}

.service-card__media {
  position: relative;
  height: 215px;
  overflow: hidden;
  background-color: #0e1015;
}

.service-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.service-card:hover .service-card__media img {
  transform: scale(1.05);
}

.service-card__icon {
  position: absolute;
  right: 16px;
  bottom: 14px;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background-color: var(--gold);
  color: #0b0c0f;
  display: flex;
  align-items: center;
  justify-content: center;
}

.service-card__body {
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.service-card__body h3 {
  font-family: var(--font-display);
  font-size: 1.32rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  margin-bottom: 10px;
  color: var(--text-primary);
}

.service-card__body p {
  font-size: 0.92rem;
  color: var(--text-muted);
  margin-bottom: 18px;
}

.service-card__list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 22px;
}

.service-card__list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.86rem;
  color: var(--text-secondary);
}

.service-card__list svg {
  color: var(--gold);
  flex-shrink: 0;
}

.service-card__link {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--gold);
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  transition: gap 0.2s ease, color 0.2s ease;
}

.service-card__link:hover {
  gap: 10px;
  color: var(--gold-light);
}

@media (max-width: 1024px) {
  .services-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 660px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
  .service-card__body {
    padding: 20px;
  }
}
</style>
