import { Motion } from "@motionone/solid"
import { createSignal, onMount, onCleanup } from "solid-js"
import { ShieldCheck, Dumbbell, CalendarCheck, LockKeyhole } from "lucide-solid"
import Counter from "./Counter"
import TextReveal from "./TextReveal"
import { createInView } from "../hooks/createInView"

export default function About() {
  const { setRef, isVisible } = createInView()

  const stats = [
    { value: "24/7", counterTarget: 24, counterSuffix: "/7", label: "Member Access", icon: <LockKeyhole class="w-6 h-6 text-[var(--gold)]" /> },
    { value: "$70", counterTarget: 70, counterFrom: 200, counterPrefix: "$", label: "Per Month", icon: <CalendarCheck class="w-6 h-6 text-[var(--gold)]" /> },
    { value: "0", counterTarget: 0, label: "BS Fees", icon: <ShieldCheck class="w-6 h-6 text-[var(--gold)]" /> },
    { value: "100%", counterTarget: 100, counterSuffix: "%", label: "Private", icon: <Dumbbell class="w-6 h-6 text-[var(--gold)]" /> },
  ]

  return (
    <section ref={setRef} id="about" class="py-16 md:py-24 lg:py-40 px-6 bg-[var(--surface)] relative overflow-hidden">
      {/* Decorative background grid */}
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Animated background glow */}
      <Motion.div
        animate={isVisible() ? { opacity: [0, 0.08, 0.04] } : { opacity: 0 }}
        transition={{ duration: 4, repeat: Infinity, easing: "ease-in-out" }}
        class="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,168,76,0.2) 0%, transparent 70%)" }}
      />

      <div class="max-w-7xl mx-auto relative z-10">
        <div class="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div class="relative">
            <Motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible() ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.8, easing: [0.16, 1, 0.3, 1] }}
            >
              <p class="text-[10px] font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase mb-4 md:mb-6 text-[var(--gold)] flex items-center gap-4">
                <span class="w-8 h-px bg-[var(--gold)]" /> Who We Are
              </p>
              <h2 class="text-4xl md:text-5xl lg:text-7xl font-black uppercase leading-[0.9] mb-6 md:mb-10 tracking-tighter">
                <TextReveal class="text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-500">
                  Train Like
                </TextReveal>
                <br />
                <TextReveal delay={0.15} class="text-[var(--gold)]">
                  The Gods
                </TextReveal>
              </h2>
            </Motion.div>

            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.3, easing: [0.16, 1, 0.3, 1] }}
              class="space-y-4 md:space-y-6 text-neutral-400 leading-relaxed text-base md:text-lg max-w-2xl font-medium"
            >
              <p>
                At Valhalla we believe the gym atmosphere can make or break a fitness journey.
                We strive to provide an exceptional community and a safe place where you can
                come to put in the work and become the best version of yourself.
              </p>
              <p>
                With 24/7 member access and all the essential tools and resources you need,
                there's truly no reason to wait. Join today and start getting stronger,
                healthier, and more confident every single day.
              </p>
            </Motion.div>

            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.5, easing: [0.16, 1, 0.3, 1] }}
              class="mt-12 flex flex-wrap gap-6"
            >
              <a
                href="#pricing"
                class="group relative inline-flex items-center justify-center font-black tracking-[0.2em] uppercase text-xs px-8 py-4 bg-[var(--gold)] text-black overflow-hidden transition-transform hover:scale-105 active:scale-95"
              >
                <span class="relative z-10">Get Started</span>
                <div class="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </a>
              <a
                href="#contact"
                class="inline-flex items-center justify-center font-bold tracking-[0.2em] uppercase text-xs px-8 py-4 text-neutral-300 border border-neutral-700 hover:border-white hover:text-white transition-colors duration-300"
              >
                Schedule a Tour
              </a>
            </Motion.div>
          </div>

          {/* Stats Grid */}
          <div class="grid grid-cols-2 gap-px bg-neutral-900 border border-neutral-800">
            {stats.map((s, i) => (
              <Motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible() ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: 0.1 * i + 0.3, easing: [0.16, 1, 0.3, 1] }}
                class="group p-10 bg-[var(--surface-2)] flex flex-col gap-4 relative overflow-hidden transition-colors duration-300 hover:bg-neutral-900"
              >
                <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                  {s.icon}
                </div>
                <div class="relative z-10">
                  <span class="block text-5xl font-black text-white mb-2 tracking-tighter">
                    {s.counterTarget !== undefined && s.counterTarget > 0 ? (
                      <Counter
                        target={s.counterTarget}
                        from={s.counterFrom}
                        prefix={s.counterPrefix}
                        suffix={s.counterSuffix}
                      />
                    ) : (
                      s.value
                    )}
                  </span>
                  <span class="block text-xs font-bold tracking-[0.2em] uppercase text-[var(--gold)]">
                    {s.label}
                  </span>
                </div>
                {/* Hover gradient line */}
                <div class="absolute bottom-0 left-0 h-1 bg-[var(--gold)] w-0 group-hover:w-full transition-all duration-500 ease-out" />
              </Motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
