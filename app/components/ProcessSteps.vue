<template>
  <section class="band process">
    <div class="wrap">
      <div class="rv center-head">
        <span class="tag">Paso a paso</span>
        <h2>Así trabajamos contigo</h2>
        <p class="lead">Planeamos, instalamos y operamos cada montaje con nuestro propio equipo técnico, de principio a fin.</p>
      </div>
      <ol class="steps">
        <li
          v-for="(step, i) in processSteps"
          :key="step.title"
          class="step rv"
          :style="{ transitionDelay: `${i * 90}ms` }"
        >
          <span class="step-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
