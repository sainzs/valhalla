import { createSignal, onMount, onCleanup } from "solid-js"

interface TextRevealProps {
  children: string
  class?: string
  delay?: number
}

export default function TextReveal(props: TextRevealProps) {
  const [isVisible, setIsVisible] = createSignal(false)
  let ref!: HTMLElement

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref) observer.observe(ref)
    onCleanup(() => observer.disconnect())
  })

  const words = () => props.children.split(" ")

  return (
    <span ref={ref} class={`inline-block ${props.class ?? ""}`}>
      {words().map((word, wi) => (
        <span class="text-reveal-line inline-block overflow-hidden mr-[0.25em]">
          <span
            class="inline-block"
            style={{
              transform: isVisible() ? "translateY(0)" : "translateY(110%)",
              transition: `transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${(props.delay ?? 0) + wi * 0.06}s`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  )
}
