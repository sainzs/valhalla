/**
 * Magnetic button effect.
 * Performance: getBoundingClientRect() is cached once on mouseenter,
 * not re-read on every mousemove (which forces layout reflow each call).
 */
export default function MagneticButton(props: { children: any; class?: string }) {
  let ref!: HTMLDivElement
  let cachedRect: DOMRect | null = null

  function handleMouseEnter() {
    // Measure once when the mouse enters — rect is stable until the user leaves
    cachedRect = ref?.getBoundingClientRect() ?? null
  }

  function handleMouseMove(e: MouseEvent) {
    if (!ref || !cachedRect) return
    const x = e.clientX - cachedRect.left - cachedRect.width / 2
    const y = e.clientY - cachedRect.top - cachedRect.height / 2
    ref.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
  }

  function handleMouseLeave() {
    cachedRect = null
    if (ref) ref.style.transform = "translate(0px, 0px)"
  }

  return (
    <div
      ref={ref}
      class={`magnetic-btn ${props.class ?? ""}`}
      style={{ display: "contents" }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {props.children}
    </div>
  )
}
