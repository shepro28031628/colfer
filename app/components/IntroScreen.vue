<script setup lang="ts">
// Intro a pantalla completa: brillo girando, el logo entra, las letras aparecen,
// se dibuja una línea y suena una pieza corta de música. Se cierra sola,
// con un toque/clic en cualquier parte o con cualquier tecla.
const done = useIntroDone()
// La música solo suena en la intro de la página de Inicio
const withMusic = useRoute().path === '/'
const leaving = ref(false)
const soundOn = ref(false)
const runId = ref(0) // cambiarlo reinicia las animaciones CSS
const letters = [...'COLFEK']
const DURATION = 3600

let timer: ReturnType<typeof setTimeout> | undefined
let music: ReturnType<typeof createIntroMusic> = null

const restartTimer = (ms: number) => {
  if (timer) clearTimeout(timer)
  timer = setTimeout(finish, ms)
}

function finish() {
  if (leaving.value || done.value) return
  if (timer) clearTimeout(timer)
  leaving.value = true
  window.removeEventListener('keydown', onKey)
  if (music) {
    music.fadeOut(0.6)
    const m = music
    setTimeout(() => m.close(), 1200)
    music = null
  }
  // Espera a que termine la animación de salida
  setTimeout(() => {
    done.value = true
  }, 650)
}

function onKey(e: KeyboardEvent) {
  // Tab/Shift permiten llegar al botón de sonido sin cerrar la intro
  if (e.key === 'Tab' || e.key === 'Shift') return
  if ((e.target as HTMLElement | null)?.closest?.('.intro-sound')) return
  finish()
}

/** Arranca la música y reinicia la animación para que ambas vayan sincronizadas. */
function startShow() {
  if (!music) return
  soundOn.value = true
  runId.value++
  music.play()
  restartTimer(DURATION)
}

async function toggleSound() {
  if (!withMusic) return
  if (soundOn.value) {
    music?.fadeOut(0.3)
    soundOn.value = false
    return
  }
  music ??= createIntroMusic()
  if (!music) return
  try {
    await music.ctx.resume()
  } catch {
    return
  }
  startShow()
}

onMounted(() => {
  if (done.value) return
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  restartTimer(reduce ? 600 : DURATION)
  window.addEventListener('keydown', onKey)

  // Si el navegador permite reproducir audio sin interacción, suena de una vez
  if (!withMusic) return
  music = createIntroMusic()
  if (music?.ctx.state === 'running' && !reduce) startShow()
})

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
  window.removeEventListener('keydown', onKey)
  music?.close()
})
</script>

<template>
  <div id="intro" :class="{ leaving, done }" @click="finish">
    <div :key="runId" class="intro-anim" aria-hidden="true">
      <div class="intro-glow" />
      <div class="intro-in">
        <div class="intro-logo"><img src="/logo.webp" alt="" width="210" height="210" fetchpriority="high"></div>
        <div class="intro-name">
          <span v-for="(ch, i) in letters" :key="i" :style="{ '--i': i }">{{ ch }}</span>
          <span class="sas" style="--i: 7">SAS</span>
          <i class="intro-line" />
        </div>
        <div class="intro-sub">PRODUCCIÓN TÉCNICA &amp; ESCENARIOS</div>
      </div>
      <span class="intro-skip">Toca para continuar</span>
    </div>
    <button
      v-if="withMusic"
      class="intro-sound"
      :class="{ on: soundOn }"
      type="button"
      :aria-pressed="soundOn"
      :aria-label="soundOn ? 'Silenciar música de la intro' : 'Activar música de la intro'"
      @click.stop="toggleSound"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
        <template v-if="soundOn">
          <path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </template>
        <template v-else>
          <path d="M22 9l-6 6M16 9l6 6" />
        </template>
      </svg>
      <span>{{ soundOn ? 'Silenciar' : 'Activar sonido' }}</span>
    </button>
  </div>
</template>
