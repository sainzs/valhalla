import { createSignal, onMount, onCleanup, Show } from "solid-js"
import { Motion } from "@motionone/solid"
import { Menu, X } from "lucide-solid"

export default function Nav() {
  const [scrolled, setScrolled] = createSignal(false)
  const [hidden, setHidden] = createSignal(false)
  const [open, setOpen] = createSignal(false)
  let lastScrollY = 0

  onMount(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      // Hide on scroll down, show on scroll up
      if (y > 400 && y > lastScrollY && !open()) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      lastScrollY = y
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onCleanup(() => window.removeEventListener("scroll", onScroll))
  })

  const links = [
    { href: "#about", label: "About" },
    { href: "#owners", label: "Coaches" },
    { href: "#gallery", label: "Gallery" },
    { href: "#pricing", label: "Pricing" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <header
      class="fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{
        background: scrolled() ? "rgba(10,10,10,0.85)" : "transparent",
        "backdrop-filter": scrolled() ? "blur(16px) saturate(180%)" : "none",
        "-webkit-backdrop-filter": scrolled() ? "blur(16px) saturate(180%)" : "none",
        "border-bottom": scrolled() ? "1px solid rgba(201,168,76,0.1)" : "1px solid transparent",
        transform: hidden() ? "translateY(-100%)" : "translateY(0)",
      }}
    >
      <div class="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" class="flex items-center gap-3 group relative z-50">
          <Motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, easing: [0.16, 1, 0.3, 1] }}
          >
            <span
              class="text-2xl font-black tracking-[0.2em] uppercase transition-colors duration-300"
              style={{ color: "var(--gold)" }}
            >
              Valhalla
            </span>
          </Motion.div>
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            class="hidden lg:block w-px h-6 bg-neutral-800"
          />
          <Motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, easing: [0.16, 1, 0.3, 1] }}
          >
            <span class="text-xs font-semibold tracking-[0.3em] uppercase text-neutral-400 hidden sm:block group-hover:text-white transition-colors duration-300">
              Strength Gym
            </span>
          </Motion.div>
        </a>

        {/* Desktop links */}
        <nav class="hidden md:flex items-center gap-10">
          {links.map((l, i) => (
            <Motion.a
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * i, easing: [0.16, 1, 0.3, 1] }}
              href={l.href}
              class="text-xs font-bold tracking-[0.2em] uppercase text-neutral-400 hover:text-white transition-colors duration-300 relative group"
            >
              {l.label}
              <span class="absolute -bottom-2 left-0 w-0 h-px bg-[var(--gold)] transition-all duration-300 group-hover:w-full" />
            </Motion.a>
          ))}
          <Motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5, easing: [0.16, 1, 0.3, 1] }}
            href="#pricing"
            class="relative overflow-hidden text-xs font-black tracking-[0.2em] uppercase px-6 py-3 border border-[var(--gold)] text-[var(--gold)] group"
          >
            <span class="relative z-10 group-hover:text-black transition-colors duration-300">
              Join Now
            </span>
            <div class="absolute inset-0 bg-[var(--gold)] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          </Motion.a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          class="md:hidden relative z-50 text-white p-2 -mr-2"
          onClick={() => setOpen(!open())}
          aria-label="Toggle menu"
        >
          <Show when={open()} fallback={<Menu class="w-6 h-6" />}>
            <X class="w-6 h-6" />
          </Show>
        </button>
      </div>

      {/* Mobile full-screen menu overlay */}
      <div
        class="fixed inset-0 bg-black/95 backdrop-blur-xl z-40 md:hidden flex flex-col justify-center items-center gap-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          opacity: open() ? "1" : "0",
          "pointer-events": open() ? "auto" : "none",
          transform: open() ? "translateY(0)" : "translateY(-20px)",
        }}
      >
        {links.map((l, i) => (
          <a
            href={l.href}
            class="text-2xl font-black tracking-[0.2em] uppercase text-neutral-400 hover:text-white transition-colors duration-300"
            onClick={() => setOpen(false)}
            style={{
              opacity: open() ? "1" : "0",
              transform: open() ? "translateY(0)" : "translateY(20px)",
              transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 * i + 0.1}s`,
            }}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#pricing"
          class="mt-8 text-lg font-black tracking-[0.2em] uppercase px-12 py-4 bg-[var(--gold)] text-black"
          onClick={() => setOpen(false)}
          style={{
            opacity: open() ? "1" : "0",
            transform: open() ? "translateY(0)" : "translateY(20px)",
            transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.5s`,
          }}
        >
          Join Now
        </a>
      </div>
    </header>
  )
}
