<script setup lang="ts">
const introDone = useIntroDone()

useHead({
  titleTemplate: (title) => (title && title !== 'COLFEK S.A.S.' ? `${title} · COLFEK S.A.S.` : 'COLFEK S.A.S.'),
  // Bloquea el scroll del body mientras se ve la intro
  bodyAttrs: {
    class: computed(() => (introDone.value ? '' : 'locked')),
  },
})

useReveal()
</script>

<template>
  <IntroScreen />
  <SiteHeader />
  <main>
    <NuxtPage />
  </main>
  <SiteFooter />
  <a class="wa" :href="WHATSAPP_URL" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">
    <WhatsAppIcon />
  </a>
</template>
