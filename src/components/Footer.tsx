import { Motion } from "@motionone/solid"

export default function Footer() {
  return (
    <footer class="py-20 px-6 bg-[var(--surface-2)] relative overflow-hidden border-t border-[var(--gold)]/10">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(201,168,76,0.03)_0%,transparent_50%)] pointer-events-none" />

      {/* Decorative background lines */}
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:6rem_6rem] pointer-events-none" />

      <div class="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <Motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, easing: [0.16, 1, 0.3, 1] }}
          class="flex flex-col items-center md:items-start gap-4"
        >
          <a href="#" class="flex flex-col gap-1 group">
            <span class="text-3xl font-black tracking-[0.2em] uppercase text-white group-hover:text-[var(--gold)] transition-colors duration-300">
              Valhalla
            </span>
            <span class="text-[10px] font-bold tracking-[0.4em] uppercase text-[var(--gold)]/80 group-hover:text-[var(--gold)] transition-colors duration-300">
              Strength Gym
            </span>
          </a>
          <p class="text-neutral-500 text-xs font-bold tracking-[0.2em] uppercase mt-2 text-center md:text-left">
            American Fork, Utah <span class="mx-2 text-[var(--gold)]/30">•</span> 24/7 Private Access
          </p>
        </Motion.div>

        {/* Center marquee-style tagline */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, easing: [0.16, 1, 0.3, 1] }}
          class="hidden lg:flex items-center gap-6"
        >
          <span class="w-16 h-px bg-gradient-to-r from-transparent to-[var(--gold)]/20" />
          <span class="text-[10px] font-black tracking-[0.5em] uppercase text-neutral-600 whitespace-nowrap">
            Strong A.F.
          </span>
          <span class="w-16 h-px bg-gradient-to-l from-transparent to-[var(--gold)]/20" />
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, easing: [0.16, 1, 0.3, 1] }}
          class="flex items-center gap-10"
        >
          <a
            href="https://www.instagram.com/valhalla_strength_gym/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-neutral-500 hover:text-[var(--gold)] transition-all duration-300 hover:scale-110"
            aria-label="Instagram"
          >
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a
            href="#pricing"
            class="relative overflow-hidden text-[10px] font-black tracking-[0.3em] uppercase px-8 py-4 border border-[var(--gold)] text-[var(--gold)] group"
          >
            <span class="relative z-10 group-hover:text-black transition-colors duration-300">Join Now</span>
            <div class="absolute inset-0 bg-[var(--gold)] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          </a>
        </Motion.div>
      </div>

      <Motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        class="max-w-7xl mx-auto mt-20 pt-8 border-t border-neutral-800/50 text-center relative z-10"
      >
        <p class="text-neutral-600 text-[10px] font-bold tracking-[0.2em] uppercase">
          © {new Date().getFullYear()} Valhalla Strength Gym. <span class="hidden sm:inline">All rights reserved.</span>
        </p>
      </Motion.div>
    </footer>
  )
}
