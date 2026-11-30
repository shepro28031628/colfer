/**
 * Música de la intro sintetizada con Web Audio: no usa archivos ni tiene derechos de autor.
 * Estructura (en segundos desde que arranca):
 *   0.0 – 1.8  colchón que se abre + bombo tipo latido que acelera + barrido de ruido
 *   1.8        golpe de escenario (bombo, sub, acorde y platillo) cuando aparece el nombre
 *   1.95–2.3   destellos agudos mientras se dibuja la línea dorada
 */

/** Momento del golpe principal; coincide con la línea dorada de la intro. */
export const INTRO_HIT = 1.8

type Ctx = AudioContext

export function createIntroMusic() {
  const AC: typeof AudioContext | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return null

  const ctx: Ctx = new AC()
  let master: GainNode | null = null
  let noiseBuf: AudioBuffer | null = null

  const noise = () => {
    if (noiseBuf) return noiseBuf
    const len = ctx.sampleRate * 2
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = noiseBuf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    return noiseBuf
  }

  /** Envolvente: sube a `peak` en `attack` s y cae en `decay` s. */
  const env = (g: GainNode, t: number, peak: number, attack: number, decay: number) => {
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay)
  }

  const kick = (out: AudioNode, t: number, level: number) => {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(160, t)
    o.frequency.exponentialRampToValueAtTime(42, t + 0.14)
    env(g, t, level, 0.005, 0.32)
    o.connect(g).connect(out)
    o.start(t)
    o.stop(t + 0.4)
  }

  const boom = (out: AudioNode, t: number) => {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(70, t)
    o.frequency.exponentialRampToValueAtTime(30, t + 1.2)
    env(g, t, 0.85, 0.01, 1.6)
    o.connect(g).connect(out)
    o.start(t)
    o.stop(t + 1.7)
  }

  const chord = (
    out: AudioNode,
    t: number,
    freqs: number[],
    o: { level: number; attack: number; decay: number; from: number; to: number },
  ) => {
    const f = ctx.createBiquadFilter()
    f.type = 'lowpass'
    f.Q.value = 0.8
    f.frequency.setValueAtTime(o.from, t)
    f.frequency.exponentialRampToValueAtTime(o.to, t + o.attack + o.decay)
    const g = ctx.createGain()
    env(g, t, o.level, o.attack, o.decay)
    f.connect(g).connect(out)
    for (const fr of freqs) {
      for (const detune of [-8, 8]) {
        const osc = ctx.createOscillator()
        osc.type = 'sawtooth'
        osc.frequency.value = fr
        osc.detune.value = detune
        osc.connect(f)
        osc.start(t)
        osc.stop(t + o.attack + o.decay + 0.05)
      }
    }
  }

  const riser = (out: AudioNode, t: number, dur: number) => {
    const src = ctx.createBufferSource()
    src.buffer = noise()
    src.loop = true
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.Q.value = 1.4
    f.frequency.setValueAtTime(300, t)
    f.frequency.exponentialRampToValueAtTime(7000, t + dur)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.2, t + dur)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.06)
    src.connect(f).connect(g).connect(out)
    src.start(t)
    src.stop(t + dur + 0.1)
  }

  const crash = (out: AudioNode, t: number) => {
    const src = ctx.createBufferSource()
    src.buffer = noise()
    const f = ctx.createBiquadFilter()
    f.type = 'highpass'
    f.frequency.value = 4500
    const g = ctx.createGain()
    env(g, t, 0.26, 0.004, 1.8)
    src.connect(f).connect(g).connect(out)
    src.start(t)
    src.stop(t + 1.9)
  }

  const pling = (out: AudioNode, t: number, freq: number) => {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'triangle'
    o.frequency.value = freq
    env(g, t, 0.07, 0.005, 0.7)
    o.connect(g).connect(out)
    o.start(t)
    o.stop(t + 0.8)
  }

  const stopNow = () => {
    if (!master) return
    master.gain.cancelScheduledValues(ctx.currentTime)
    master.gain.setValueAtTime(0.0001, ctx.currentTime)
    const old = master
    setTimeout(() => old.disconnect(), 50)
    master = null
  }

  /** Toca la pieza completa desde el principio. */
  const play = () => {
    stopNow()
    const t0 = ctx.currentTime + 0.05
    const hit = t0 + INTRO_HIT

    master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, t0)
    master.gain.exponentialRampToValueAtTime(0.5, t0 + 0.25)
    const comp = ctx.createDynamicsCompressor()
    master.connect(comp).connect(ctx.destination)
    const out = master

    // Colchón en re menor que se abre hasta el golpe
    chord(out, t0, [73.42, 110, 146.83, 174.61], { level: 0.07, attack: INTRO_HIT - 0.05, decay: 0.12, from: 180, to: 2400 })
    // Bombo tipo latido que acelera
    for (const k of [0, 0.5, 0.9, 1.22, 1.45, 1.62, 1.72]) kick(out, t0 + k, 0.5 + k * 0.22)
    // Barrido de ruido ascendente
    riser(out, t0 + 0.2, INTRO_HIT - 0.2)
    // Golpe de escenario
    kick(out, hit, 1)
    boom(out, hit)
    chord(out, hit, [146.83, 220, 293.66, 349.23, 440], { level: 0.12, attack: 0.02, decay: 2.6, from: 4200, to: 500 })
    crash(out, hit)
    // Destellos mientras se dibuja la línea
    ;[587.33, 698.46, 880, 1174.66].forEach((f, i) => pling(out, hit + 0.15 + i * 0.11, f))
  }

  /** Baja el volumen suavemente hasta silenciar. */
  const fadeOut = (dur = 0.6) => {
    if (!master) return
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
    master.gain.exponentialRampToValueAtTime(0.0001, now + dur)
    const old = master
    setTimeout(() => old.disconnect(), dur * 1000 + 50)
    master = null
  }

  const close = () => {
    stopNow()
    if (ctx.state !== 'closed') ctx.close().catch(() => {})
  }

  return { ctx, play, fadeOut, close }
}
