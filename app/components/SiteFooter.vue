<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="wrap foot-g">
      <div class="foot-brand">
        <NuxtLink class="brand" to="/">
          <img src="/logo.webp" alt="Logo COLFEK" width="38" height="38" loading="lazy">COLFEK <b>SAS</b>
        </NuxtLink>
        <p>Producción técnica, sonido, iluminación, pantallas LED, estructuras y montaje de escenarios para eventos de todo formato.</p>
        <div class="foot-social">
          <a :href="INSTAGRAM_URL" target="_blank" rel="noopener" aria-label="Instagram de COLFEK">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
          </a>
          <a :href="WHATSAPP_URL" target="_blank" rel="noopener" aria-label="WhatsApp de COLFEK"><WhatsAppIcon /></a>
        </div>
      </div>
      <nav aria-label="Pie de página">
        <h3 class="foot-title">Páginas</h3>
        <ul class="foot-list">
          <li v-for="link in navLinks" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li>
          <li><NuxtLink to="/contacto">Contacto</NuxtLink></li>
        </ul>
      </nav>
      <div>
        <h3 class="foot-title">Contacto</h3>
        <ul class="foot-list">
          <li v-for="p in phones" :key="p.number">
            <a :href="`https://wa.me/${p.number}`" target="_blank" rel="noopener">{{ p.label }}</a>
          </li>
          <li><a :href="INSTAGRAM_URL" target="_blank" rel="noopener">@colfek_sas</a></li>
          <li>Bogotá D.C. – Colombia</li>
        </ul>
      </div>
    </div>
    <div class="foot-line" />
    <div class="wrap foot-bottom">
      <span>© {{ year }} COLFEK S.A.S. · Producción Técnica &amp; Escenarios</span>
      <span>Bogotá D.C. – Colombia</span>
    </div>
  </footer>
</template>
