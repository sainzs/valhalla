import { createSignal, onMount, onCleanup, createEffect } from "solid-js"

interface CounterProps {
  target: number
  from?: number
  suffix?: string
  prefix?: string
  duration?: number
  class?: string
}

export default function Counter(props: CounterProps) {
  const [value, setValue] = createSignal(0)
  const [isVisible, setIsVisible] = createSignal(false)
  let ref!: HTMLElement

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible()) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref) observer.observe(ref)
    onCleanup(() => observer.disconnect())
  })

  // React to isVisible becoming true — fires the counting animation
  createEffect(() => {
    if (!isVisible()) return

    const duration = props.duration ?? 2000
    const target = props.target
    const from = props.from ?? 0
    const start = performance.now()
    let raf = 0
    setValue(from)

    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(from + eased * (target - from)))
      if (progress < 1) {
        raf = requestAnimationFrame(animate)
      }
    }

    raf = requestAnimationFrame(animate)
    onCleanup(() => cancelAnimationFrame(raf))
  })

  return (
    <span ref={ref} class={`counter-value ${props.class ?? ""}`}>
      {props.prefix}
      {value()}
      {props.suffix}
    </span>
  )
}
