<script setup>
import { reactive, ref } from 'vue'
import { MessageCircle, ChevronDown, Send } from 'lucide-vue-next'
import { perguntasFrequentes, servicos, categoriasVeiculo, buildWhatsAppUrl } from '../data/oficina'

const form = reactive({
  nome: '',
  categoria: 'Sedan',
  veiculo: '',
  servico: 'Funilaria e Lanternagem',
  detalhes: ''
})

const openFaqIndex = ref(0)

function toggleFaq(index) {
  openFaqIndex.value = openFaqIndex.value === index ? -1 : index
}

function submitQuote() {
  const linhas = [
    'Olá, equipe da Oficina 043! Gostaria de solicitar um orçamento:',
    `• Nome: ${form.nome || 'Não informado'}`,
    `• Categoria: ${form.categoria}`,
    `• Veículo / Ano: ${form.veiculo || 'Não informado'}`,
    `• Serviço desejado: ${form.servico}`,
    form.detalhes ? `• Detalhes: ${form.detalhes}` : ''
  ].filter(Boolean)

  window.open(buildWhatsAppUrl(linhas.join('\n')), '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section id="orcamento" class="section">
    <div class="container quote-grid">
      <div class="quote-card" data-reveal>
        <h2 class="section-title">
          Solicite seu <span class="text-gold">orçamento</span>
        </h2>
        <p class="section-subtitle quote-card__intro">
          Preencha os dados abaixo para abrir o WhatsApp com a mensagem pronta e agilizar seu
          atendimento.
        </p>

        <form class="quote-form" @submit.prevent="submitQuote">
          <div class="form-field">
            <span>Tipo de veículo</span>
            <div class="vehicle-pills" role="radiogroup" aria-label="Tipo de veículo">
              <button
                v-for="cat in categoriasVeiculo"
                :key="cat"
                type="button"
                class="vehicle-pill"
                :class="{ 'vehicle-pill--active': form.categoria === cat }"
                @click="form.categoria = cat"
              >
                {{ cat }}
              </button>
            </div>
          </div>

          <div class="form-row">
            <label class="form-field">
              <span>Seu nome</span>
              <input
                v-model="form.nome"
                type="text"
                placeholder="Ex.: Carlos Silva"
                required
              />
            </label>

            <label class="form-field">
              <span>Modelo e ano</span>
              <input
                v-model="form.veiculo"
                type="text"
                placeholder="Ex.: Honda Civic 2021"
                required
              />
            </label>
          </div>

          <label class="form-field">
            <span>Serviço desejado</span>
            <select v-model="form.servico">
              <option v-for="s in servicos" :key="s.id" :value="s.titulo">
                {{ s.titulo }}
              </option>
              <option value="Outro serviço / Avaliação completa">
                Outro serviço / Avaliação completa
              </option>
            </select>
          </label>

          <label class="form-field">
            <span>Conte brevemente o que precisa</span>
            <textarea
              v-model="form.detalhes"
              rows="3"
              placeholder="Ex.: Pequeno amassado na porta traseira, risco no para-choque ou revisão pré-viagem..."
            />
          </label>

          <button type="submit" class="btn btn--gold quote-form__submit">
            <MessageCircle :size="18" />
            <span>Enviar orçamento pelo WhatsApp</span>
            <Send :size="15" />
          </button>
        </form>
      </div>

      <div class="faq-col" data-reveal data-reveal-delay="2">
        <h2 class="section-title">
          Perguntas <span class="text-gold">frequentes</span>
        </h2>

        <div class="faq-list">
          <div
            v-for="(item, index) in perguntasFrequentes"
            :key="item.pergunta"
            class="faq-item"
            :class="{ 'faq-item--open': openFaqIndex === index }"
          >
            <button
              type="button"
              class="faq-item__trigger"
              :aria-expanded="openFaqIndex === index"
              @click="toggleFaq(index)"
            >
              <span>{{ item.pergunta }}</span>
              <ChevronDown :size="18" class="faq-item__chevron" />
            </button>
            <div v-if="openFaqIndex === index" class="faq-item__answer">
              <p>{{ item.resposta }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quote-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 44px;
  align-items: start;
}

.quote-card,
.faq-col {
  min-width: 0;
}

.quote-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--gold-border);
  border-radius: var(--radius-lg);
  padding: 34px 32px;
  box-shadow: var(--shadow-card);
}

.quote-card__intro {
  margin-bottom: 22px;
  font-size: 0.94rem;
}

.quote-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.vehicle-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.vehicle-pill {
  padding: 8px 13px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background-color: var(--bg-primary);
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.vehicle-pill:hover {
  border-color: var(--gold);
  color: var(--gold-light);
}

.vehicle-pill--active {
  background-color: var(--gold);
  border-color: var(--gold);
  color: #0b0c0f;
  font-weight: 600;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.form-field span {
  font-size: 0.83rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.13);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 3px rgba(201, 162, 63, 0.16);
}

.form-field textarea {
  resize: vertical;
}

.quote-form__submit {
  width: 100%;
  margin-top: 6px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 22px;
}

.faq-item {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: border-color 0.2s ease;
}

.faq-item--open {
  border-color: var(--gold-border);
}

.faq-item__trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  text-align: left;
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 600;
  cursor: pointer;
}

.faq-item__chevron {
  flex-shrink: 0;
  color: var(--gold);
  transition: transform 0.22s ease;
}

.faq-item--open .faq-item__chevron {
  transform: rotate(180deg);
}

.faq-item__answer {
  padding: 0 20px 18px;
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.68;
}

@media (max-width: 960px) {
  .quote-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 580px) {
  .quote-card {
    padding: 24px 18px;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
