import { Motion } from "@motionone/solid"
import { createSignal, onMount, onCleanup, For } from "solid-js"

import img1 from "../assets/images/gallery-1.jpg"
import img2 from "../assets/images/gallery-2.jpg"
import img3 from "../assets/images/gallery-3.jpg"
import img4 from "../assets/images/gallery-4.jpg"
import img5 from "../assets/images/gallery-5.jpg"
import img6 from "../assets/images/gallery-6.jpg"
import img7 from "../assets/images/gallery-7.jpg"
import img8 from "../assets/images/gallery-8.jpg"
import img9 from "../assets/images/gallery-9.jpg"

const IMAGES = [
  { src: img1, alt: "Valhalla gym weight room", tall: true },
  { src: img2, alt: "Valhalla gym equipment", tall: false },
  { src: img3, alt: "Valhalla gym interior", tall: false },
  { src: img4, alt: "Valhalla gym training area", tall: true },
  { src: img5, alt: "Valhalla gym dumbbells", tall: false },
  { src: img6, alt: "Valhalla gym machines", tall: false },
  { src: img7, alt: "Valhalla gym free weights", tall: false },
  { src: img8, alt: "Valhalla gym setup", tall: false },
  { src: img9, alt: "Valhalla gym exterior", tall: false },
]

export default function Gallery() {
  const [lightbox, setLightbox] = createSignal<number | null>(null)
  const [isVisible, setIsVisible] = createSignal(false)
  const [scrollX, setScrollX] = createSignal(0)
  const [scrollProgress, setScrollProgress] = createSignal(0)
  let sectionRef!: HTMLElement
  let trackRef!: HTMLDivElement

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.05, rootMargin: "100px" }
    )
    if (sectionRef) observer.observe(sectionRef)
    onCleanup(() => observer.disconnect())
  })

  // Horizontal scroll driven by vertical scroll.
  // Layout measurements (offsetTop/offsetHeight) are cached on mount and on resize
  // so we never call getBoundingClientRect() inside the scroll hot path.
  onMount(() => {
    let sectionTop = 0
    let sectionHeight = 0
    let trackWidth = 0
    const windowH = window.innerHeight

    const measureLayout = () => {
      if (!sectionRef || !trackRef) return
      sectionTop = sectionRef.offsetTop
      sectionHeight = sectionRef.offsetHeight
      trackWidth = trackRef.scrollWidth - window.innerWidth
    }
    measureLayout()
    window.addEventListener("resize", measureLayout, { passive: true })

    // scrollY comes directly from the Lenis event detail — no getBoundingClientRect()
    const onSmoothScroll = (e: Event) => {
      const { scrollY } = (e as CustomEvent<{ scrollY: number }>).detail
      const relTop = sectionTop - scrollY
      if (relTop <= windowH && relTop + sectionHeight > 0) {
        const progress = (windowH - relTop) / (windowH + sectionHeight)
        const clamped = Math.max(0, Math.min(1, progress))
        setScrollX(-clamped * trackWidth)
        setScrollProgress(clamped)
      }
    }
    document.addEventListener("smoothscroll", onSmoothScroll)

    onCleanup(() => {
      document.removeEventListener("smoothscroll", onSmoothScroll)
      window.removeEventListener("resize", measureLayout)
    })
  })

  // Keyboard navigation for lightbox
  onMount(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightbox() === null) return
      if (e.key === "Escape") setLightbox(null)
      if (e.key === "ArrowLeft") navigateLightbox(-1)
      if (e.key === "ArrowRight") navigateLightbox(1)
    }
    window.addEventListener("keydown", onKeyDown)
    onCleanup(() => window.removeEventListener("keydown", onKeyDown))
  })

  const currentLightbox = () => lightbox() !== null ? IMAGES[lightbox()!] : null

  const navigateLightbox = (dir: number) => {
    const current = lightbox()
    if (current === null) return
    const next = current + dir
    if (next >= 0 && next < IMAGES.length) setLightbox(next)
  }

  return (
    <section ref={sectionRef} id="gallery" class="relative bg-black">
      {/* Sticky container for horizontal scroll */}
      <div class="h-[300vh] relative">
        <div class="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
          {/* Header */}
          <div class="px-6 md:px-10 pt-24 pb-12 relative z-10">
            <Motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              class="text-[10px] font-bold tracking-[0.4em] uppercase mb-4 text-[var(--gold)]"
            >
              The Facility
            </Motion.p>
            <div class="flex items-end justify-between">
              <Motion.h2
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isVisible() ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, delay: 0.1, easing: [0.16, 1, 0.3, 1] }}
                class="text-6xl md:text-8xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-600"
              >
                The Forge
              </Motion.h2>
              <Motion.div
                initial={{ opacity: 0 }}
                animate={isVisible() ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                class="hidden md:flex items-center gap-3 text-neutral-500"
              >
                <span class="text-[10px] font-bold tracking-[0.3em] uppercase">Scroll to explore</span>
                <div class="w-20 h-px bg-neutral-700 relative overflow-hidden">
                  <div
                    class="absolute inset-y-0 left-0 bg-[var(--gold)] transition-[width] duration-100"
                    style={{ width: `${scrollProgress() * 100}%` }}
                  />
                </div>
              </Motion.div>
            </div>
          </div>

          {/* Horizontal scroll track */}
          <div
            ref={trackRef}
            class="flex gap-6 px-6 md:px-10 pb-10 items-start"
            style={{
              transform: `translate3d(${scrollX()}px, 0, 0)`,
              "will-change": "transform",
            }}
          >
            <For each={IMAGES}>
              {(img, i) => (
                <Motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isVisible() ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8, delay: 0.08 * i(), easing: [0.16, 1, 0.3, 1] }}
                  class="shrink-0 overflow-hidden cursor-pointer group relative bg-neutral-900"
                  style={{
                    width: "clamp(280px, 30vw, 500px)",
                    height: img.tall ? "clamp(500px, 55vh, 700px)" : "clamp(300px, 35vh, 450px)",
                  }}
                  onClick={() => setLightbox(i())}
                  data-cursor-hover
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    class="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 filter grayscale-[0.3] group-hover:grayscale-0"
                    loading="lazy"
                  />
                  <div class="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
                    <div class="opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] w-16 h-16 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm">
                      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                  {/* Bottom gradient overlay */}
                  <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Motion.div>
              )}
            </For>
          </div>

          {/* Instagram link */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            class="px-6 md:px-10 pb-8"
          >
            <a
              href="https://www.instagram.com/valhalla_strength_gym/"
              target="_blank"
              rel="noopener noreferrer"
              class="group inline-flex items-center gap-4 text-xs font-bold tracking-[0.3em] uppercase text-neutral-400 hover:text-white transition-colors duration-300"
            >
              <svg class="w-6 h-6 text-[var(--gold)] group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              Follow on Instagram
            </a>
          </Motion.div>
        </div>
      </div>

      {/* Lightbox with keyboard navigation */}
      {lightbox() !== null && currentLightbox() && (
        <div
          class="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          {/* Close button */}
          <button
            class="absolute top-8 right-8 text-white/60 hover:text-white p-4 transition-colors z-10"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev */}
          {lightbox()! > 0 && (
            <button
              class="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-4 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1) }}
              aria-label="Previous image"
            >
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          {/* Next */}
          {lightbox()! < IMAGES.length - 1 && (
            <button
              class="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-4 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1) }}
              aria-label="Next image"
            >
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <Motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, easing: [0.16, 1, 0.3, 1] }}
            src={currentLightbox()!.src}
            alt={currentLightbox()!.alt}
            class="max-w-full max-h-[90vh] object-contain shadow-2xl"
            onClick={(e: Event) => e.stopPropagation()}
          />

          {/* Image counter + keyboard hint */}
          <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-[0.3em] uppercase text-neutral-500">
            {lightbox()! + 1} / {IMAGES.length}
            <span class="hidden md:inline ml-4 text-neutral-700">← → ESC</span>
          </div>
        </div>
      )}
    </section>
  )
}
