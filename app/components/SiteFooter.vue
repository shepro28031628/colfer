<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="wrap f">
      <span><strong style="color: var(--ink)">COLFEK S.A.S.</strong> · Producción Técnica &amp; Escenarios</span>
      <nav class="f-links" aria-label="Pie de página">
        <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
        <NuxtLink to="/contacto">Contacto</NuxtLink>
      </nav>
      <span>© {{ year }} · Bogotá D.C. – Colombia</span>
    </div>
  </footer>
</template>
