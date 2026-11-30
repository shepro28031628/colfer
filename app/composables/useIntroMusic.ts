/**
 * Sonido de la intro: "Epic movie trailer whoosh impact" de Mixkit
 * (Mixkit Sound Effects Free License, uso comercial gratuito).
 *
 * El archivo tiene un barrido que crece y el golpe principal a los 3,0 s.
 * Se reproduce desde AUDIO_OFFSET para que ese golpe caiga en INTRO_HIT,
 * justo cuando aparece el nombre y se dibuja la línea dorada.
 */

const AUDIO_SRC = '/audio/intro.mp3'
/** Momento de la intro (s) en que suena el golpe principal. */
export const INTRO_HIT = 1.8
/** Golpe principal dentro del archivo (s). */
const AUDIO_HIT = 3.0
const AUDIO_OFFSET = AUDIO_HIT - INTRO_HIT

export function createIntroMusic() {
  const AC: typeof AudioContext | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return null

  const ctx = new AC()
  let buffer: AudioBuffer | null = null
  let loading: Promise<boolean> | null = null
  let master: GainNode | null = null
  let source: AudioBufferSourceNode | null = null

  /** Descarga y decodifica el audio una sola vez (solo cuando va a sonar). */
  const load = () =>
    (loading ??= fetch(AUDIO_SRC)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
      .then((data) => ctx.decodeAudioData(data))
      .then((b) => {
        buffer = b
        return true
      })
      .catch(() => false))

  const stopNow = () => {
    try {
      source?.stop()
    } catch {
      /* ya detenido */
    }
    source?.disconnect()
    master?.disconnect()
    source = null
    master = null
  }

  /** Reproduce desde el principio (requiere `load()` completado). */
  const play = () => {
    if (!buffer || ctx.state === 'closed') return
    stopNow()
    const t0 = ctx.currentTime + 0.02
    master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, t0)
    master.gain.exponentialRampToValueAtTime(0.9, t0 + 0.12)
    master.connect(ctx.destination)
    source = ctx.createBufferSource()
    source.buffer = buffer
    source.connect(master)
    source.start(t0, AUDIO_OFFSET)
  }

  /** Baja el volumen suavemente y detiene el audio. */
  const fadeOut = (dur = 0.6) => {
    if (!master || !source) return
    const now = ctx.currentTime
    const g = master.gain
    g.cancelScheduledValues(now)
    g.setValueAtTime(Math.max(g.value, 0.0001), now)
    g.exponentialRampToValueAtTime(0.0001, now + dur)
    const s = source
    const m = master
    source = null
    master = null
    setTimeout(() => {
      try {
        s.stop()
      } catch {
        /* ya detenido */
      }
      s.disconnect()
      m.disconnect()
    }, dur * 1000 + 50)
  }

  const close = () => {
    stopNow()
    if (ctx.state !== 'closed') ctx.close().catch(() => {})
  }

  return { ctx, load, play, fadeOut, close }
}
