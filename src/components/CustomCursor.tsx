import { onMount, onCleanup } from "solid-js"

/**
 * Performance: bypasses SolidJS signals entirely for position updates.
 * Writes transform directly to DOM refs at 60fps — no reactive overhead.
 * Signals are only used for visibility/hover state (rare events).
 */
export default function CustomCursor() {
  let dotEl!: HTMLDivElement
  let ringEl!: HTMLDivElement
  let isVisible = false

  onMount(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return

    let raf = 0
    let targetX = -100
    let targetY = -100
    let ringX = -100
    let ringY = -100

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!isVisible) {
        isVisible = true
        if (dotEl) dotEl.style.opacity = "1"
        if (ringEl) ringEl.style.opacity = "1"
      }
    }

    const onMouseLeave = () => {
      isVisible = false
      if (dotEl) dotEl.style.opacity = "0"
      if (ringEl) ringEl.style.opacity = "0"
    }

    const onMouseEnter = () => {
      isVisible = true
      if (dotEl) dotEl.style.opacity = "1"
      if (ringEl) ringEl.style.opacity = "1"
    }

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const hovering =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        !!target.closest("a") ||
        !!target.closest("button") ||
        !!target.closest("[data-cursor-hover]")
      const dotInner = dotEl?.firstElementChild as HTMLElement
      const ringInner = ringEl?.firstElementChild as HTMLElement
      if (dotInner) dotInner.className = `cursor-glow__dot${hovering ? " cursor-glow__dot--hovering" : ""}`
      if (ringInner) ringInner.className = `cursor-glow__ring${hovering ? " cursor-glow__ring--hovering" : ""}`
    }

    const loop = () => {
      // Lerp ring toward target
      ringX += (targetX - ringX) * 0.15
      ringY += (targetY - ringY) * 0.15

      // Direct DOM writes — no signal overhead
      if (dotEl) dotEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      if (ringEl) ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`

      raf = requestAnimationFrame(loop)
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true })
    document.addEventListener("mouseleave", onMouseLeave)
    document.addEventListener("mouseenter", onMouseEnter)
    document.addEventListener("mouseover", onMouseOver, { passive: true })
    raf = requestAnimationFrame(loop)

    onCleanup(() => {
      cancelAnimationFrame(raf)
      window.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseleave", onMouseLeave)
      document.removeEventListener("mouseenter", onMouseEnter)
      document.removeEventListener("mouseover", onMouseOver)
    })
  })

  return (
    <>
      <div
        ref={dotEl}
        class="cursor-glow"
        style={{ opacity: "0", transform: "translate3d(-100px, -100px, 0)", transition: "opacity 0.3s ease" }}
      >
        <div class="cursor-glow__dot" />
      </div>
      <div
        ref={ringEl}
        class="cursor-glow"
        style={{ opacity: "0", transform: "translate3d(-100px, -100px, 0)", transition: "opacity 0.3s ease" }}
      >
        <div class="cursor-glow__ring" />
      </div>
    </>
  )
}
