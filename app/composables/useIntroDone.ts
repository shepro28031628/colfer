/** Estado compartido: `true` cuando la intro terminó (o el usuario la saltó). */
export const useIntroDone = () => useState('intro-done', () => false)
