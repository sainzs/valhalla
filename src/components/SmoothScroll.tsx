import { onMount, onCleanup } from "solid-js"
import Lenis from "lenis"

/**
 * Smooth scroll provider using Lenis.
 * Dispatches a 'smoothscroll' CustomEvent on document with { scrollY, progress, velocity }.
 * RAF handle is stored and cancelled on cleanup to prevent accumulation on remount.
 */
export default function SmoothScroll(props: { children: any }) {
  onMount(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
    })

    lenis.on("scroll", ({ scroll, progress, velocity }: { scroll: number; progress: number; velocity: number }) => {
      document.dispatchEvent(
        new CustomEvent("smoothscroll", {
          detail: { scrollY: scroll, progress, velocity },
        })
      )
    })

    // Store handle so it can be cancelled on cleanup — prevents RAF accumulation on HMR remount
    let rafHandle = 0
    function tick(time: number) {
      lenis.raf(time)
      rafHandle = requestAnimationFrame(tick)
    }
    rafHandle = requestAnimationFrame(tick)

    ;(window as any).__lenis = lenis

    onCleanup(() => {
      cancelAnimationFrame(rafHandle)
      lenis.destroy()
      ;(window as any).__lenis = undefined
    })
  })

  return props.children
}
