<script setup lang="ts">
useSeoMeta({
  title: 'Servicios',
  description:
    'Sonido profesional, iluminación escénica, pantallas LED, estructuras, escenografía, efectos especiales, energía y proveeduría para eventos.',
})
</script>

<template>
  <div>
    <PageHeader
      tag="Lo que hacemos"
      title="Nuestros servicios"
      lead="Todo lo técnico de tu evento con un solo equipo: planeamos, instalamos y operamos cada montaje de principio a fin."
    />
    <ServicesSection :heading="false" />
    <ProcessSteps />
    <CtaBand />
  </div>
</template>
