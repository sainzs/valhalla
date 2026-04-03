import { createSignal, onMount, onCleanup } from "solid-js"

/**
 * Returns a reactive signal that becomes true once the element is in view.
 * Automatically disconnects after first intersection.
 */
export function createInView(threshold = 0.05, rootMargin = "100px") {
  const [isVisible, setIsVisible] = createSignal(false)
  let ref!: HTMLElement

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()   // fire once, then stop
        }
      },
      { threshold, rootMargin }
    )
    if (ref) observer.observe(ref)
    onCleanup(() => observer.disconnect())
  })

  return { ref: () => ref, setRef: (el: HTMLElement) => { ref = el }, isVisible }
}
