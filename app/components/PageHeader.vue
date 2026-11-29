<script setup lang="ts">
// Encabezado de las páginas internas (Nosotros, Servicios, Contacto)
defineProps<{
  tag: string
  title: string
  lead?: string
}>()
</script>

<template>
  <section class="page-head">
    <div class="wrap rv">
      <span class="tag">{{ tag }}</span>
      <h1>{{ title }}</h1>
      <p v-if="lead" class="lead">{{ lead }}</p>
    </div>
  </section>
</template>
