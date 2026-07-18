import { onMounted, onUnmounted } from 'vue'

/**
 * Reveal-on-scroll: adds `.visible` to every element matching `selector`
 * (default `.fade-in`) as it enters the viewport, then stops observing it.
 * Child components mount before the parent, so a parent calling this in setup
 * still sees their `.fade-in` elements in the DOM by the time it runs.
 */
export function useScrollReveal(selector = '.fade-in') {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )
    document.querySelectorAll(selector).forEach((el) => observer?.observe(el))
  })

  onUnmounted(() => observer?.disconnect())
}
