import { Motion } from "@motionone/solid"
import { ChevronDown } from "lucide-solid"
import heroBg from "../assets/images/hero-bg.jpg"
import { createSignal, onMount, onCleanup } from "solid-js"
import MagneticButton from "./MagneticButton"

export default function Hero() {
  const [scrollY, setScrollY] = createSignal(0)
  const [mousePos, setMousePos] = createSignal({ x: 0, y: 0 })

  onMount(() => {
    // Only the Lenis event — no native scroll fallback (Lenis inits synchronously)
    const onSmoothScroll = (e: Event) => {
      const { scrollY: y } = (e as CustomEvent<{ scrollY: number }>).detail
      setScrollY(y)
    }
    document.addEventListener("smoothscroll", onSmoothScroll)

    // rAF-throttle mousemove: buffer in plain vars, apply once per frame
    let mx = 0, my = 0, mouseTicking = false
    const handleMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 20
      my = (e.clientY / window.innerHeight - 0.5) * 20
      if (!mouseTicking) {
        mouseTicking = true
        requestAnimationFrame(() => {
          setMousePos({ x: mx, y: my })
          mouseTicking = false
        })
      }
    }
    window.addEventListener("mousemove", handleMouse, { passive: true })

    onCleanup(() => {
      document.removeEventListener("smoothscroll", onSmoothScroll)
      window.removeEventListener("mousemove", handleMouse)
    })
  })

  return (
    <section id="hero" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Parallax Background with mouse tracking */}
      <div
        class="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 mix-blend-luminosity"
        style={{
          "background-image": `url(${heroBg})`,
          transform: `translate3d(${mousePos().x * 0.3}px, ${scrollY() * 0.4 + mousePos().y * 0.3}px, 0) scale(1.1)`,
          filter: "contrast(1.2) grayscale(0.2)",
          transition: "transform 0.1s ease-out",
        }}
      />

      {/* Ambient gold glow that follows mouse */}
      <div
        class="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: `radial-gradient(800px circle at ${mousePos().x * 5 + 50}% ${mousePos().y * 5 + 50}%, rgba(201,168,76,0.15), transparent 60%)`,
          transition: "background 0.3s ease",
        }}
      />

      {/* Overlays */}
      <div class="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/50" />
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,0.8)_100%)]" />

      {/* Content */}
      <div class="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col items-center text-center mt-20">
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, easing: [0.16, 1, 0.3, 1] }}
          class="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
        >
          <span class="w-2 h-2 rounded-full bg-[var(--gold)] animate-pulse" />
          <span class="text-xs font-bold tracking-[0.2em] uppercase text-neutral-300">
            American Fork, Utah
          </span>
        </Motion.div>

        <Motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.1, easing: [0.16, 1, 0.3, 1] }}
          class="font-black uppercase leading-[0.85] flex flex-col items-center gap-2"
        >
          <span
            class="text-[clamp(5rem,18vw,14rem)] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-500"
            style={{
              "text-shadow": "0 0 80px rgba(255,255,255,0.1)",
              transform: `translate3d(${mousePos().x * 0.5}px, ${mousePos().y * 0.5}px, 0)`,
              transition: "transform 0.3s ease-out",
            }}
          >
            Strong
          </span>
          <span
            class="text-[clamp(5rem,18vw,14rem)] tracking-tighter text-transparent bg-clip-text"
            style={{
              "background-image": "linear-gradient(to bottom, #f0c84a, #c9a84c)",
              "text-shadow": "0 0 60px rgba(201,168,76,0.3)",
              transform: `translate3d(${mousePos().x * -0.5}px, ${mousePos().y * -0.5}px, 0)`,
              transition: "transform 0.3s ease-out",
            }}
          >
            A.F.
          </span>
        </Motion.h1>

        <Motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, easing: [0.16, 1, 0.3, 1] }}
          class="text-lg md:text-2xl text-neutral-400 max-w-2xl mx-auto mt-6 font-medium leading-relaxed"
        >
          The best private strength gym in American Fork.
          <br class="hidden sm:block" />
          <span class="text-neutral-200">24/7 access. No BS fees. Just iron.</span>
        </Motion.p>

        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, easing: [0.16, 1, 0.3, 1] }}
          class="flex flex-col sm:flex-row gap-6 justify-center mt-12 w-full sm:w-auto"
        >
          <MagneticButton>
            <a
              href="#pricing"
              class="group relative inline-flex items-center justify-center font-black tracking-[0.2em] uppercase text-sm px-10 py-5 overflow-hidden transition-transform duration-300 hover:scale-105 active:scale-95 bg-[var(--gold)] text-black"
            >
              <span class="relative z-10">Join Today — $70/mo</span>
              <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#about"
              class="group relative inline-flex items-center justify-center font-bold tracking-[0.2em] uppercase text-sm px-10 py-5 border border-neutral-700 text-neutral-300 hover:text-white hover:border-neutral-500 transition-all duration-300"
            >
              Learn More
            </a>
          </MagneticButton>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, easing: [0.16, 1, 0.3, 1] }}
          class="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {['24/7 Access', 'Private Gym', 'Women & Teens Coaching'].map((chip) => (
            <span class="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-bold tracking-[0.28em] uppercase text-neutral-200 backdrop-blur-md">
              {chip}
            </span>
          ))}
        </Motion.div>
      </div>

      {/* Scroll indicator */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrollY() > 100 ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-neutral-500"
      >
        <span class="text-[10px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <Motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, easing: "ease-in-out" }}
        >
          <ChevronDown class="w-5 h-5 opacity-50" />
        </Motion.div>
      </Motion.div>

      {/* Bottom edge gradient */}
      <div class="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
    </section>
  )
}
