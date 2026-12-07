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
      <!-- Silhueta esportiva fiel à logo da Oficina 043 (spoiler esquerdo, teto cupê, vidro, retrovisor e capô à direita) -->
      <path
        d="M22 46 C17 37, 17 29, 24 23 L78 14 L88 9 L72 9 L96 13 C118 4, 154 2, 186 4 C212 6, 229 12, 244 21 L254 15 L251 22 C284 23, 312 31, 330 46 C310 34, 282 28, 244 27 C231 27, 222 23, 211 16 C188 9, 152 8, 120 14 C101 17, 90 20, 74 22 L28 28 C23 32, 22 39, 22 46 Z"
        fill="#C9A23F"
      />
      <!-- Friso interno da janela lateral -->
      <path
        d="M126 16 C148 11, 172 11, 190 19 L232 21 C215 24, 190 23, 168 21 L156 14 C146 14, 136 15, 126 16 Z"
        fill="#C9A23F"
      />

      <!-- Texto OFICINA largo e espaçado -->
      <text
        x="170"
        y="40"
        text-anchor="middle"
        fill="#E6EAF0"
        font-family="'Outfit', sans-serif"
        font-size="15"
        font-weight="600"
        letter-spacing="17"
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

      <!-- Linha fina horizontal dourada -->
      <rect x="24" y="114" width="292" height="1.5" rx="1" fill="#C9A23F" opacity="0.75" />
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
  width: 128px;
}

.brand-logo__slogan {
  margin-top: 6px;
  font-family: var(--font-display);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.25em;
  color: var(--gold);
  text-transform: uppercase;
}
</style>
