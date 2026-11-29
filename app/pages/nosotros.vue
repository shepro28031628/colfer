<script setup lang="ts">
useSeoMeta({
  title: 'Nosotros',
  description: 'Conoce a COLFEK S.A.S.: especialistas en producción técnica, sonido, iluminación y montaje de escenarios en Bogotá.',
})
</script>

<template>
  <div>
    <PageHeader tag="Quiénes somos" title="Especialistas en producción técnica y escenarios" :lead="aboutText" />
    <section class="band about">
      <div class="wrap">
        <StatsGrid class="stats-4 rv" />
      </div>
      <MissionVision />
    </section>
    <WhySection />
    <CtaBand />
  </div>
</template>
