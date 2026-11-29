<script setup lang="ts">
useSeoMeta({ title: 'COLFEK S.A.S.' })
</script>

<template>
  <div>
    <HeroSection />
    <AboutSection />
    <ServicesSection :limit="4" />
    <WhySection />
    <CtaBand />
  </div>
</template>
