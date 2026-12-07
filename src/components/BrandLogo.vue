<script setup>
defineProps({
  showSlogan: {
    type: Boolean,
    default: false
  },
  compact: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <div class="brand-logo" :class="{ 'brand-logo--compact': compact }">
    <svg
      viewBox="0 0 260 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="brand-logo__svg"
      role="img"
      aria-label="Oficina 043 - Excelência em cada detalhe"
    >
      <!-- Silhueta limpa do carro em dourado sólido -->
      <path
        d="M22 25 C54 13, 92 6, 134 6 C174 6, 204 14, 238 25 C212 19, 178 13, 134 13 C92 13, 56 18, 22 25 Z"
        fill="#C9A23F"
      />

      <!-- Texto OFICINA espaçado -->
      <text
        x="130"
        y="40"
        text-anchor="middle"
        fill="#D5DBE5"
        font-family="'Outfit', sans-serif"
        font-size="13"
        font-weight="600"
        letter-spacing="11"
      >
        OFICINA
      </text>

      <!-- Número 043 sem degradê (prata sólido + 4 dourado sólido) -->
      <text
        x="130"
        y="93"
        text-anchor="middle"
        font-family="'Outfit', sans-serif"
        font-size="60"
        font-weight="800"
        font-style="italic"
        letter-spacing="4"
      >
        <tspan fill="#F1F3F6">0</tspan>
        <tspan fill="#C9A23F">4</tspan>
        <tspan fill="#F1F3F6">3</tspan>
      </text>

      <rect x="38" y="103" width="184" height="1.5" rx="1" fill="#C9A23F" opacity="0.7" />
    </svg>

    <span v-if="showSlogan" class="brand-logo__slogan">
      EXCELÊNCIA EM CADA DETALHE
    </span>
  </div>
</template>

<style scoped>
.brand-logo {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  user-select: none;
}

.brand-logo__svg {
  width: 146px;
  height: auto;
}

.brand-logo--compact .brand-logo__svg {
  width: 112px;
}

.brand-logo__slogan {
  margin-top: 6px;
  font-family: var(--font-display);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.24em;
  color: var(--gold);
  text-transform: uppercase;
}
</style>
