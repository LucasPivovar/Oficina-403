<script setup>
import { MapPin, Clock, Phone, Navigation, Building2 } from 'lucide-vue-next'
import BrandLogo from './BrandLogo.vue'
import { oficinaConfig, buildWhatsAppUrl } from '../data/oficina'

const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  oficinaConfig.endereco.mapsQuery
)}&output=embed`

const whatsappLink = buildWhatsAppUrl(
  'Olá! Gostaria de falar com a Oficina 043 em Santa Felicidade.'
)

const currentYear = new Date().getFullYear()
</script>

<template>
  <section id="localizacao" class="section section--alt location-section">
    <div class="container">
      <div class="section-header" data-reveal>
        <h2 class="section-title">
          Onde estamos em <span class="text-gold">Curitiba</span>
        </h2>
        <p class="section-subtitle">
          Atendimento em Santa Felicidade com fácil acesso. Agende sua visita ou traga seu carro
          para uma avaliação presencial.
        </p>
      </div>

      <div class="location-grid">
        <div class="location-info" data-reveal>
          <div class="info-block">
            <div class="info-block__icon">
              <MapPin :size="20" />
            </div>
            <div class="info-block__body">
              <h3>Endereço</h3>
              <p>{{ oficinaConfig.endereco.rua }}</p>
              <p>
                {{ oficinaConfig.endereco.bairro }}, {{ oficinaConfig.endereco.cidade }} -
                {{ oficinaConfig.endereco.estado }}
              </p>
              <p class="info-block__muted">CEP {{ oficinaConfig.endereco.cep }}</p>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block__icon">
              <Clock :size="20" />
            </div>
            <div class="info-block__body">
              <h3>Horário de atendimento</h3>
              <ul class="hours-list">
                <li v-for="h in oficinaConfig.horarios" :key="h.dias">
                  <span>{{ h.dias }}</span>
                  <strong>{{ h.hora }}</strong>
                </li>
              </ul>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block__icon">
              <Phone :size="20" />
            </div>
            <div class="info-block__body">
              <h3>Contato direto</h3>
              <p>{{ oficinaConfig.whatsappFormatado }}</p>
              <p class="info-block__muted">Responsável: {{ oficinaConfig.responsavel }}</p>
            </div>
          </div>

          <div class="location-actions">
            <a
              :href="oficinaConfig.endereco.mapsLink"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--gold"
            >
              <Navigation :size="17" />
              Traçar rota no Google Maps
            </a>
            <a
              :href="whatsappLink"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--outline"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div class="location-map" data-reveal data-reveal-delay="2">
          <iframe
            :src="mapEmbedUrl"
            title="Localização da Oficina 043 em Santa Felicidade, Curitiba"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          />
        </div>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="divider-gold" />
    <div class="container footer__inner">
      <div class="footer__brand">
        <BrandLogo show-slogan />
        <p class="footer__desc">
          Funilaria, pintura automotiva, reparos express e revisão veicular em Santa Felicidade,
          Curitiba - PR.
        </p>
      </div>

      <div class="footer__col">
        <h4>Navegação</h4>
        <a href="#inicio">Início</a>
        <a href="#servicos">Serviços</a>
        <a href="#express">Antes e Depois</a>
        <a href="#diferenciais">Diferenciais</a>
        <a href="#orcamento">Orçamento</a>
      </div>

      <div class="footer__col">
        <h4>Institucional</h4>
        <p class="footer__meta">
          <Building2 :size="14" />
          <span>CNPJ: {{ oficinaConfig.cnpj }}</span>
        </p>
        <p class="footer__meta">
          <MapPin :size="14" />
          <span>{{ oficinaConfig.endereco.completo }}</span>
        </p>
        <p class="footer__meta">
          <span>Responsável: {{ oficinaConfig.responsavel }}</span>
        </p>
      </div>
    </div>

    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <span>© {{ currentYear }} {{ oficinaConfig.nome }}. Todos os direitos reservados.</span>
        <span>{{ oficinaConfig.slogan }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.location-grid {
  display: grid;
  grid-template-columns: 0.95fr 1.15fr;
  gap: 32px;
  align-items: stretch;
}

.location-info {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.info-block {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.info-block__body {
  flex: 1;
  min-width: 0;
  overflow-wrap: break-word;
}

.info-block__icon {
  flex-shrink: 0;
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

.info-block h3 {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 600;
  margin-bottom: 4px;
  color: var(--text-primary);
}

.info-block p {
  font-size: 0.92rem;
  color: var(--text-secondary);
}

.info-block__muted {
  color: var(--text-muted) !important;
  font-size: 0.84rem !important;
  margin-top: 2px;
}

.hours-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.hours-list li {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 14px;
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.hours-list strong {
  color: var(--gold);
  font-weight: 600;
}

.location-actions {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 8px;
}

.location-map {
  min-height: 420px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--gold-border);
  background-color: var(--bg-surface);
  box-shadow: var(--shadow-card);
}

.location-map iframe {
  width: 100%;
  height: 100%;
  min-height: 420px;
  border: 0;
  filter: invert(92%) hue-rotate(180deg) contrast(0.92) saturate(0.85);
}

.footer {
  background-color: #07080a;
}

.footer__inner {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr 1fr;
  gap: 42px;
  padding: 60px 0 46px;
}

.footer__brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.footer__desc {
  font-size: 0.9rem;
  color: var(--text-muted);
  max-width: 350px;
}

.footer__col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer__col h4 {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--gold);
  margin-bottom: 4px;
}

.footer__col a {
  font-size: 0.9rem;
  color: var(--text-muted);
  transition: color 0.2s ease;
}

.footer__col a:hover {
  color: var(--text-primary);
}

.footer__meta {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--text-muted);
}

.footer__meta svg {
  flex-shrink: 0;
  margin-top: 4px;
  color: var(--gold);
}

.footer__bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding: 18px 0;
  font-size: 0.82rem;
  color: var(--text-muted);
}

.footer__bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

@media (max-width: 960px) {
  .location-grid {
    grid-template-columns: 1fr;
  }
  .footer__inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 580px) {
  .location-info {
    padding: 24px 18px;
  }
  .location-actions .btn {
    width: 100%;
  }
  .location-map,
  .location-map iframe {
    min-height: 320px;
  }
}
</style>
