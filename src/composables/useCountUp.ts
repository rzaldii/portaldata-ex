import { ref, watch, type Ref } from 'vue'

export function useCountUp(
  targetValue: Ref<number>,
  isVisible: Ref<boolean>,
  duration = 600
) {
  const displayValue = ref(0)
  let animationFrame: number | null = null

  watch(isVisible, (visible) => {
    if (!visible) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      displayValue.value = targetValue.value
      return
    }

    const start = performance.now()
    const end = targetValue.value

    function animate(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      displayValue.value = Math.round(eased * end)
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    if (animationFrame) cancelAnimationFrame(animationFrame)
    animationFrame = requestAnimationFrame(animate)
  }, { immediate: true })

  return { displayValue }
}
