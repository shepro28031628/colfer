<script setup lang="ts">
const route = useRoute()
const solid = ref(false)
const open = ref(false)

const onScroll = () => {
  solid.value = window.scrollY > 40
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

// Cierra el menú móvil al cambiar de página
watch(
  () => route.path,
  () => {
    open.value = false
  },
)
</script>

<template>
  <header id="top" :class="{ solid, menuopen: open }">
    <nav class="nav" aria-label="Principal">
      <NuxtLink class="brand" to="/">
        <img src="/logo.webp" alt="Logo COLFEK" width="38" height="38">COLFEK <b>SAS</b>
      </NuxtLink>
      <button
        class="burger"
        type="button"
        :aria-label="open ? 'Cerrar menú' : 'Abrir menú'"
        :aria-expanded="open"
        aria-controls="menu"
        @click="open = !open"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      <div id="menu" class="menu" :class="{ open }">
        <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
        <NuxtLink to="/contacto" class="cta">Contáctanos</NuxtLink>
      </div>
    </nav>
  </header>
</template>
