<!-- Resumen de "Quiénes somos" para la página de inicio -->
<template>
  <section class="band about">
    <div class="wrap about-g">
      <div class="rv">
        <span class="tag">Quiénes somos</span>
        <h2>Especialistas en producción técnica y escenarios</h2>
        <p class="lead" style="margin-top: 18px">{{ aboutText }}</p>
        <div class="btns">
          <NuxtLink class="btn g" to="/nosotros">Conoce más sobre nosotros</NuxtLink>
        </div>
      </div>
      <StatsGrid class="rv" />
    </div>
  </section>
</template>
