import type { Directive } from 'vue'

/**
 * ## vReveal
 *
 * Fades and lifts an element into view the first time it
 * intersects the viewport. Accepts an optional binding value
 * (seconds) to stagger the transition delay.
 */
export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (typeof IntersectionObserver === 'undefined') return
    el.classList.add('reveal')
    if (binding.value) el.style.transitionDelay = `${binding.value}s`
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry?.isIntersecting) {
          el.classList.add('reveal-in')
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    )
    observer.observe(el)
  },
}
