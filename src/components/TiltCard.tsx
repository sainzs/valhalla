import { createSignal } from "solid-js"

interface TiltCardProps {
  children: any
  class?: string
  maxTilt?: number
}

export default function TiltCard(props: TiltCardProps) {
  const [style, setStyle] = createSignal<Record<string, string>>({})
  const [shinePos, setShinePos] = createSignal({ x: 50, y: 50 })
  let ref!: HTMLDivElement
  const maxTilt = () => props.maxTilt ?? 8

  function handleMouseMove(e: MouseEvent) {
    if (!ref) return
    const rect = ref.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const tiltX = (y - 0.5) * -maxTilt()
    const tiltY = (x - 0.5) * maxTilt()
    setStyle({
      transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`,
    })
    setShinePos({ x: x * 100, y: y * 100 })
  }

  function handleMouseLeave() {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    })
  }

  return (
    <div
      ref={ref}
      class={`tilt-card ${props.class ?? ""}`}
      style={{
        ...style(),
        transition: style().transform ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        class="tilt-card__shine"
        style={{
          "--shine-x": `${shinePos().x}%`,
          "--shine-y": `${shinePos().y}%`,
        }}
      />
      {props.children}
    </div>
  )
}
