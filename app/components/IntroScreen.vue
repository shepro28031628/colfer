<script setup lang="ts">
// Intro a pantalla completa: se apagan las luces, aparece el logo y luego se muestra la página.
const done = useIntroDone()
const letters = [...'COLFEK']

let timer: ReturnType<typeof setTimeout> | undefined

function finish() {
  if (timer) clearTimeout(timer)
  done.value = true
}

onMounted(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  timer = setTimeout(finish, reduce ? 300 : 3100)
})

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div id="intro" :class="{ done }" aria-hidden="true">
    <div class="intro-in">
      <div class="intro-logo"><img src="/logo.webp" alt="" width="210" height="210"></div>
      <div class="intro-name">
        <span v-for="(ch, i) in letters" :key="i" :style="{ animationDelay: `${1 + i * 0.08}s` }">{{ ch }}</span>
        <span class="sas" style="animation-delay: 1.6s">SAS</span>
      </div>
      <div class="intro-sub">PRODUCCIÓN TÉCNICA &amp; ESCENARIOS</div>
      <div class="intro-bar"><i /></div>
    </div>
    <button class="skip" type="button" :tabindex="done ? -1 : 0" @click="finish">Saltar intro</button>
  </div>
</template>
