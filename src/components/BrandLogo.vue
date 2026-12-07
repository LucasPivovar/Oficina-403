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
      viewBox="0 0 340 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="brand-logo__svg"
      role="img"
      aria-label="Oficina 043 - Excelência em cada detalhe"
    >
      <!-- Silhueta esportiva do carro fiel à arte oficial da Oficina 043 (spoiler à esquerda, teto fastback, retrovisor e capô à direita) -->
      <path
        d="M16 52 C10 38, 12 27, 20 22 L76 12 L89 7 L73 7 L64 11 C88 6, 126 2, 166 2 C202 2, 228 9, 250 18 L256 14 L261 15 L254 20 C286 21, 314 29, 330 45 C308 32, 278 24, 240 23 L228 19 C205 10, 179 7, 152 7 C124 7, 98 11, 78 17 L24 26 C17 31, 15 41, 16 52 Z"
        fill="#C9A23F"
      />
      <!-- Detalhe interno da linha de janela -->
      <path
        d="M116 15 C140 9, 168 8, 192 15 L220 20 L148 20 C138 16, 128 15, 116 15 Z"
        fill="#C9A23F"
        opacity="0.9"
      />

      <!-- Texto OFICINA espaçado e largo (estilo geométrico da logo oficial) -->
      <text
        x="170"
        y="40"
        text-anchor="middle"
        fill="#E6EAF0"
        font-family="'Outfit', sans-serif"
        font-size="13.5"
        font-weight="600"
        letter-spacing="14"
      >
        OFICINA
      </text>

      <!-- Número 043 fiel à identidade: largo, geométrico e chanfrado (0 e 3 prata sólido, 4 dourado sólido) -->
      <!-- 0 -->
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M56 49 H102 C115 49, 122 56, 122 68 V86 C122 98, 115 105, 102 105 H56 C42 105, 34 98, 34 86 V68 C34 56, 42 49, 56 49 Z M62 63 C58 63, 56 65, 56 69 V85 C56 89, 58 91, 62 91 H96 C100 91, 102 89, 102 85 V69 C102 65, 100 63, 96 63 H62 Z"
        fill="#E6EAF0"
      />

      <!-- 4 (dourado sólido) -->
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M172 49 H202 V84 H212 V97 H202 V105 H180 V97 H130 V84 L172 49 Z M180 64 L155 84 H180 V64 Z"
        fill="#C9A23F"
      />

      <!-- 3 -->
      <path
        d="M234 49 H286 C298 49, 305 55, 305 64 C305 70, 301 74, 294 76 C302 78, 306 83, 306 90 C306 99, 298 105, 286 105 H234 C224 105, 220 100, 220 91 H240 C240 92, 241 93, 245 93 H280 C284 93, 286 91, 286 88 C286 85, 284 83, 279 83 H245 V71 H278 C282 71, 284 69, 284 66 C284 63, 282 61, 278 61 H245 C241 61, 240 62, 240 64 H220 C220 55, 225 49, 234 49 Z"
        fill="#E6EAF0"
      />

      <!-- Linha fina dourada inferior -->
      <rect x="34" y="114" width="272" height="1.5" rx="1" fill="#C9A23F" opacity="0.75" />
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
  width: 176px;
  height: auto;
}

.brand-logo--compact .brand-logo__svg {
  width: 124px;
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
