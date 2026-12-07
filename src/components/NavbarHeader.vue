<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Menu, X, MessageCircle, MapPin } from 'lucide-vue-next'
import BrandLogo from './BrandLogo.vue'
import { oficinaConfig, buildWhatsAppUrl } from '../data/oficina'

const isScrolled = ref(false)
const mobileOpen = ref(false)
const scrollProgress = ref(0)

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Antes e Depois', href: '#express' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Processo', href: '#processo' },
  { label: 'Orçamento', href: '#orcamento' },
  { label: 'Localização', href: '#localizacao' }
]

const whatsappLink = buildWhatsAppUrl(
  'Olá! Vim pelo site da Oficina 043 e gostaria de solicitar um orçamento.'
)

function onScroll() {
  isScrolled.value = window.scrollY > 36
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0
}

function closeMobile() {
  mobileOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="navbar" :class="{ 'navbar--scrolled': isScrolled }">
    <div class="navbar__progress" :style="{ width: scrollProgress + '%' }" />

    <div class="navbar__topbar" :class="{ 'navbar__topbar--hidden': isScrolled }">
      <div class="container navbar__topbar-inner">
        <span class="navbar__topbar-item">
          <MapPin :size="13" />
          {{ oficinaConfig.endereco.completo }}
        </span>
        <span class="navbar__topbar-item navbar__topbar-item--gold">
          Funilaria • Pintura • Estética Automotiva • Revisão
        </span>
      </div>
    </div>

    <div class="container navbar__inner">
      <a href="#inicio" class="navbar__brand" aria-label="Ir para o início">
        <BrandLogo compact />
      </a>

      <nav class="navbar__nav" aria-label="Navegação principal">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" class="navbar__link">
          {{ link.label }}
        </a>
      </nav>

      <div class="navbar__actions">
        <a
          :href="whatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--gold btn--sm navbar__cta"
        >
          <MessageCircle :size="16" />
          <span>Orçamento</span>
        </a>

        <button
          type="button"
          class="navbar__toggle"
          @click="mobileOpen = !mobileOpen"
          :aria-expanded="mobileOpen"
          :aria-label="mobileOpen ? 'Fechar menu' : 'Abrir menu'"
        >
          <X v-if="mobileOpen" :size="22" />
          <Menu v-else :size="22" />
        </button>
      </div>
    </div>

    <transition name="slide-down">
      <div v-if="mobileOpen" class="navbar__mobile">
        <div class="container navbar__mobile-inner">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="navbar__mobile-link"
            @click="closeMobile"
          >
            {{ link.label }}
          </a>
          <a
            :href="whatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--gold navbar__mobile-cta"
            @click="closeMobile"
          >
            <MessageCircle :size="18" />
            Solicitar orçamento no WhatsApp
          </a>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  transition: background-color 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
  background-color: rgba(11, 12, 15, 0.45);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.navbar--scrolled {
  background-color: rgba(11, 12, 15, 0.94);
  backdrop-filter: blur(16px);
  border-bottom-color: rgba(201, 162, 63, 0.25);
}

.navbar__progress {
  position: absolute;
  top: 0;
  left: 0;
  height: 2px;
  background-color: var(--gold);
  transition: width 0.08s linear;
  z-index: 2;
}

.navbar__topbar {
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  background-color: rgba(11, 12, 15, 0.72);
  font-size: 0.76rem;
  color: var(--text-secondary);
  max-height: 40px;
  overflow: hidden;
  transition: max-height 0.28s ease, opacity 0.28s ease, border-color 0.28s ease;
}

.navbar__topbar--hidden {
  max-height: 0;
  opacity: 0;
  border-bottom-color: transparent;
}

.navbar__topbar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7px 0;
  gap: 16px;
}

.navbar__topbar-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.navbar__topbar-item--gold {
  color: var(--gold);
  font-weight: 500;
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  gap: 20px;
}

.navbar__nav {
  display: flex;
  align-items: center;
  gap: 24px;
}

.navbar__link {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-secondary);
  position: relative;
  padding: 6px 0;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.navbar__link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0;
  height: 2px;
  background-color: var(--gold);
  transition: width 0.2s ease;
}

.navbar__link:hover {
  color: var(--text-primary);
}

.navbar__link:hover::after {
  width: 100%;
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.navbar__toggle {
  display: none;
  background-color: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: var(--text-primary);
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.navbar__mobile {
  background-color: #0e1015;
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--gold-border);
  padding: 16px 0 24px;
  max-height: calc(100svh - 72px);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.navbar__mobile-inner {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.navbar__mobile-link {
  padding: 13px 6px;
  font-size: 0.98rem;
  font-weight: 500;
  color: var(--text-primary);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.navbar__mobile-cta {
  margin-top: 14px;
  width: 100%;
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 1120px) {
  .navbar__nav {
    display: none;
  }
  .navbar__toggle {
    display: inline-flex;
  }
}

@media (max-width: 960px) {
  .navbar__topbar {
    display: none;
  }
}

@media (max-width: 720px) {
  .navbar__cta span {
    display: none;
  }
  .navbar__cta {
    padding: 10px 12px;
    min-width: 44px;
    min-height: 44px;
  }
}
</style>
