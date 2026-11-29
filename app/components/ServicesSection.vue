<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** Muestra el título de la sección (en /servicios lo pone el PageHeader) */
    heading?: boolean
    /** Cantidad máxima de servicios a mostrar; si hay más, aparece el enlace a /servicios */
    limit?: number
  }>(),
  { heading: true, limit: undefined },
)

const list = computed(() => (props.limit ? services.slice(0, props.limit) : services))
const hasMore = computed(() => list.value.length < services.length)
</script>

<template>
  <section class="band services" style="background: var(--bg)">
    <div class="wrap">
      <div v-if="heading" class="rv"><span class="tag">Lo que hacemos</span><h2>Nuestros servicios</h2></div>
      <div class="svc" :style="heading ? undefined : { marginTop: 0 }">
        <article
          v-for="(svc, k) in list"
          :key="svc.title"
          class="s rv"
          :style="{ transitionDelay: `${(k % 4) * 80}ms` }"
        >
          <!-- eslint-disable-next-line vue/no-v-html -- íconos estáticos definidos en utils/content.ts -->
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            v-html="svc.icon"
          />
          <h3>{{ svc.title }}</h3>
          <p>{{ svc.text }}</p>
        </article>
      </div>
      <div v-if="hasMore" class="btns rv" style="justify-content: center; margin-top: 36px">
        <NuxtLink class="btn g" to="/servicios">Ver todos los servicios</NuxtLink>
      </div>
    </div>
  </section>
</template>
