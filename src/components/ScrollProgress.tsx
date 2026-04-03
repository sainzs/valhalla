import { createSignal, onMount, onCleanup } from "solid-js"

export default function ScrollProgress() {
  const [progress, setProgress] = createSignal(0)

  onMount(() => {
    // Only use the Lenis event — it already provides the progress value (0-1).
    // No native scroll fallback needed: Lenis initialises synchronously in onMount,
    // so by the time the user can scroll, the smoothscroll event is already firing.
    const onSmoothScroll = (e: Event) => {
      const { progress } = (e as CustomEvent<{ progress: number }>).detail
      setProgress(progress)
    }
    document.addEventListener("smoothscroll", onSmoothScroll)
    onCleanup(() => document.removeEventListener("smoothscroll", onSmoothScroll))
  })

  return (
    <div
      class="scroll-progress"
      style={{ transform: `scaleX(${progress()})` }}
    />
  )
}
