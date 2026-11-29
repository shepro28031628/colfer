/**
 * Animación "reveal on scroll": los elementos con la clase `.rv` aparecen
 * (clase `.on`) cuando entran en pantalla. Arranca cuando termina la intro
 * y se vuelve a ejecutar cada vez que se carga una página nueva.
 */
export function useReveal() {
  const nuxtApp = useNuxtApp()
  const done = useIntroDone()
  let io: IntersectionObserver | undefined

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

  onMounted(() => {
    watch(
      done,
      (isDone) => {
        if (isDone) setTimeout(scan, 100)
      },
      { immediate: true },
    )
    nuxtApp.hook('page:finish', () => {
      setTimeout(scan, 50)
    })
  })

  onBeforeUnmount(() => io?.disconnect())
}
