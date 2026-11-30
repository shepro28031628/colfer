/**
 * Animación "reveal on scroll": los elementos con la clase `.rv` aparecen
 * (clase `.on`) cuando entran en pantalla. Arranca cuando termina la intro.
 *
 * Un MutationObserver detecta los elementos nuevos que llegan al cambiar de página
 * (incluida la transición entre páginas), así ninguna sección queda invisible.
 */
export function useReveal() {
  const done = useIntroDone()
  let io: IntersectionObserver | undefined
  let mo: MutationObserver | undefined
  let pending: ReturnType<typeof setTimeout> | undefined

  const scan = () => {
    if (!done.value) return
    io ??= new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('on')
            io?.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.rv:not(.on)').forEach((el) => io!.observe(el))
  }

  const schedule = (ms = 60) => {
    if (pending) clearTimeout(pending)
    pending = setTimeout(scan, ms)
  }

  onMounted(() => {
    watch(
      done,
      (isDone) => {
        if (isDone) schedule(100)
      },
      { immediate: true },
    )
    mo = new MutationObserver(() => schedule())
    mo.observe(document.body, { childList: true, subtree: true })
  })

  onBeforeUnmount(() => {
    if (pending) clearTimeout(pending)
    mo?.disconnect()
    io?.disconnect()
  })
}
