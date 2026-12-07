<script setup>
import PageLoader from './components/PageLoader.vue'
import NavbarHeader from './components/NavbarHeader.vue'
import HeroVideoSection from './components/HeroVideoSection.vue'
import ServicesGrid from './components/ServicesGrid.vue'
import ExpressHighlightSection from './components/ExpressHighlightSection.vue'
import WhyChooseUsSection from './components/WhyChooseUsSection.vue'
import ProcessStepsSection from './components/ProcessStepsSection.vue'
import QuoteFormSection from './components/QuoteFormSection.vue'
import LocationFooter from './components/LocationFooter.vue'
import FloatingWhatsApp from './components/FloatingWhatsApp.vue'
import { useScrollReveal } from './composables/useScrollReveal'

useScrollReveal()
</script>

<template>
  <PageLoader />
  <div class="page-wrapper">
    <NavbarHeader />
    <main>
      <HeroVideoSection />
      <div class="divider-gold" />
      <ServicesGrid />
      <div class="divider-gold" />
      <ExpressHighlightSection />
      <div class="divider-gold" />
      <WhyChooseUsSection />
      <div class="divider-gold" />
      <ProcessStepsSection />
      <div class="divider-gold" />
      <QuoteFormSection />
      <div class="divider-gold" />
      <LocationFooter />
    </main>
    <FloatingWhatsApp />
  </div>
</template>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  background-color: var(--bg-primary);
  overflow-x: clip;
}
</style>
