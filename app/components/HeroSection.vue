<script setup lang="ts">
// Siluetas del público frente a la tarima (posiciones deterministas, iguales en servidor y navegador)
const crowd: { x: number; y: number; s: number; hand: boolean }[] = []
for (let x = -20, k = 0; x < 1640; x += 34, k++) {
  const y = 800 + Math.round(Math.sin(x * 0.7) * 12 + ((x * 13) % 23))
  const s = 0.9 + ((x * 7) % 5) / 10
  crowd.push({ x, y, s, hand: k % 3 === 1 })
}

// Chips flotantes: los tres servicios más visibles en tarima
const chips = services.slice(0, 3).map((s) => ({
  label: s.title === 'Video & pantallas' ? 'Pantallas LED' : s.title,
  icon: s.icon,
}))
</script>

<template>
  <section class="hero">
    <svg class="stage" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="bw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity=".75" />
          <stop offset="1" stop-color="#9fd6ff" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="by" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffd24a" stop-opacity=".85" />
          <stop offset="1" stop-color="#f0bf2c" stop-opacity="0" />
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".55" r=".6">
          <stop offset="0" stop-color="#2a3a63" />
          <stop offset=".6" stop-color="#121624" />
          <stop offset="1" stop-color="#07080c" />
        </radialGradient>
        <pattern id="truss" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 0L40 40M40 0L0 40" stroke="#4a5160" stroke-width="2.5" />
        </pattern>
        <g id="crowd">
          <circle cx="20" cy="18" r="13" />
          <path d="M0 70Q0 36 20 34Q40 36 40 70Z" />
        </g>
      </defs>
      <rect width="1600" height="900" fill="url(#glow)" />
      <!-- Pantalla LED -->
      <g opacity=".9">
        <rect x="520" y="230" width="560" height="300" rx="6" fill="#0d1526" stroke="#2b3a58" stroke-width="4" />
        <rect x="540" y="250" width="520" height="260" fill="#14325a" opacity=".55" />
        <path
          d="M540 250h520M540 302h520M540 354h520M540 406h520M540 458h520M644 250v260M748 250v260M852 250v260M956 250v260"
          stroke="#3aa6f0"
          stroke-opacity=".18"
          stroke-width="2"
        />
      </g>
      <!-- Truss -->
      <rect x="160" y="120" width="1280" height="40" fill="#1b1f28" /><rect x="160" y="120" width="1280" height="40" fill="url(#truss)" />
      <rect x="160" y="120" width="40" height="660" fill="#1b1f28" /><rect x="160" y="120" width="40" height="660" fill="url(#truss)" />
      <rect x="1400" y="120" width="40" height="660" fill="#1b1f28" /><rect x="1400" y="120" width="40" height="660" fill="url(#truss)" />
      <!-- Haces de luz -->
      <g style="mix-blend-mode: screen">
        <polygon class="beam" points="330,160 345,160 520,900 160,900" fill="url(#bw)" />
        <polygon class="beam b2" points="590,160 605,160 800,900 420,900" fill="url(#by)" />
        <polygon class="beam b3" points="995,160 1010,160 1190,900 810,900" fill="url(#bw)" />
        <polygon class="beam b4" points="1255,160 1270,160 1450,900 1080,900" fill="url(#by)" />
      </g>
      <!-- Cabezas móviles -->
      <g fill="#2a2f3a" stroke="#555d6b" stroke-width="2">
        <rect x="318" y="160" width="40" height="26" rx="5" /><rect x="578" y="160" width="40" height="26" rx="5" />
        <rect x="983" y="160" width="40" height="26" rx="5" /><rect x="1243" y="160" width="40" height="26" rx="5" />
      </g>
      <g fill="#fff3c4">
        <circle class="blink" cx="338" cy="186" r="6" />
        <circle class="blink" cx="598" cy="186" r="6" style="animation-delay: 0.6s" />
        <circle class="blink" cx="1003" cy="186" r="6" style="animation-delay: 1.2s" />
        <circle class="blink" cx="1263" cy="186" r="6" style="animation-delay: 1.8s" />
      </g>
      <!-- Parlantes -->
      <g fill="#14171e" stroke="#30364260" stroke-width="2">
        <rect x="220" y="200" width="70" height="200" rx="6" /><rect x="1310" y="200" width="70" height="200" rx="6" />
      </g>
      <!-- Piso de la tarima -->
      <path d="M120 660H1480L1560 740H40Z" fill="#191d26" /><rect x="40" y="740" width="1520" height="40" fill="#0f1218" />
      <path d="M120 660H1480" stroke="#f0bf2c" stroke-opacity=".6" stroke-width="3" />
      <!-- Público -->
      <g fill="#05060a">
        <template v-for="p in crowd" :key="p.x">
          <use href="#crowd" :transform="`translate(${p.x} ${p.y}) scale(${p.s})`" />
          <path v-if="p.hand" :d="`M${p.x + 18} ${p.y + 4}l-10 -46h6l8 40z`" />
        </template>
      </g>
    </svg>
    <!-- Chips flotantes sobre el escenario (solo en pantallas grandes) -->
    <div class="chips" aria-hidden="true">
      <span v-for="(chip, i) in chips" :key="chip.label" class="chip" :class="`chip-${i + 1}`">
        <!-- eslint-disable-next-line vue/no-v-html -- íconos estáticos -->
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="chip.icon" />
        {{ chip.label }}
      </span>
    </div>
    <div class="hero-c rv">
      <span class="tag">Bogotá D.C. · Colombia</span>
      <h1>Transformamos ideas en <em>experiencias inolvidables</em></h1>
      <p class="lead">
        Producción técnica, sonido profesional, iluminación escénica, pantallas LED, estructuras y montaje de escenarios para
        conciertos, eventos corporativos y producciones de gran formato.
      </p>
      <div class="btns">
        <NuxtLink class="btn p" to="/contacto">Cotiza tu evento</NuxtLink>
        <NuxtLink class="btn g" to="/servicios">Ver servicios</NuxtLink>
      </div>
    </div>
  </section>
</template>
