// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },

  css: ['~/assets/css/main.css'],

  app: {
    // Transición suave al cambiar de página
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'es' },
      title: 'COLFEK S.A.S.',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'COLFEK S.A.S. — Producción técnica, sonido, iluminación, pantallas LED, estructuras y montaje de escenarios en Bogotá, Colombia.',
        },
        { name: 'theme-color', content: '#0a0c11' },
        { property: 'og:title', content: 'COLFEK S.A.S.' },
        {
          property: 'og:description',
          content: 'Producción técnica, sonido, iluminación, pantallas LED, estructuras y montaje de escenarios en Bogotá, Colombia.',
        },
        { property: 'og:image', content: '/logo.webp' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/webp', href: '/logo.webp' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800;900&family=Inter:wght@400;500;600&display=swap',
        },
      ],
    },
  },

  // Todas las páginas se pre-renderizan como HTML estático (rápido y sin servidor)
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/nosotros', '/servicios', '/contacto'],
    },
  },
})
