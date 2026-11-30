<script setup lang="ts">
useSeoMeta({ title: 'COLFEK S.A.S.' })
</script>

<template>
  <div>
    <HeroSection />
    <AboutSection />
    <ServicesSection :limit="4" />
    <ProcessSteps />
    <WhySection />
    <CtaBand />
  </div>
</template>
