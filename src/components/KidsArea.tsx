import { Motion } from "@motionone/solid"
import TextReveal from "./TextReveal"
import { createInView } from "../hooks/createInView"
import { Gamepad2, Tv, ShieldCheck, HeartHandshake, BadgeCheck } from "lucide-solid"
import familyPhoto from "../assets/images/gallery-3.jpg"

const FEATURES = [
  {
    icon: <Gamepad2 class="w-10 h-10" />,
    title: "Toys & Play",
    desc: "A chill zone stocked with toys to keep little hands busy.",
  },
  {
    icon: <Tv class="w-10 h-10" />,
    title: "Screen Time",
    desc: "Kids can relax to their favorite show while you train.",
  },
  {
    icon: <ShieldCheck class="w-10 h-10" />,
    title: "Safe Space",
    desc: "A dedicated, contained area right inside the gym.",
  },
  {
    icon: <HeartHandshake class="w-10 h-10" />,
    title: "Lead by Example",
    desc: "Show your kids the value of fitness and perseverance.",
  },
]

export default function KidsArea() {
  const { setRef, isVisible } = createInView()

  return (
    <section ref={setRef} id="kids" class="py-16 md:py-24 lg:py-40 px-6 bg-black relative overflow-hidden">
      {/* Decorative radial */}
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.03)_0%,transparent_50%)] pointer-events-none" />

      <div class="max-w-7xl mx-auto relative z-10">
        <div class="grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <Motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              class="text-[10px] font-bold tracking-[0.4em] uppercase mb-6 text-[var(--gold)] flex items-center gap-4"
            >
              <span class="w-8 h-px bg-[var(--gold)]" /> Family Friendly
            </Motion.p>

            <h2 class="text-4xl md:text-5xl lg:text-7xl font-black uppercase leading-[0.9] mb-4 md:mb-6 tracking-tighter">
              <TextReveal class="text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-500">
                Little Vikings
              </TextReveal>
              <br />
              <TextReveal delay={0.15} class="text-[var(--gold)]">
                Play Area
              </TextReveal>
            </h2>

            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.3, easing: [0.16, 1, 0.3, 1] }}
              class="space-y-5 mb-12"
            >
              <p class="text-neutral-400 leading-relaxed text-base md:text-lg font-medium">
                At Valhalla, we believe fitness is a family affair. That's why we've created a safe and fun space for your little ones to hang out while you crush your workouts.
              </p>
              <p class="text-neutral-400 leading-relaxed text-base md:text-lg font-medium">
                No daycare here — just a chill zone where kids can play with toys or relax to their favorite show.
              </p>
            </Motion.div>

            {/* Philosophy callout */}
            <Motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible() ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.8, delay: 0.4, easing: [0.16, 1, 0.3, 1] }}
              class="p-4 md:p-6 border-l-2 border-[var(--gold)] bg-gradient-to-r from-[var(--gold)]/10 to-transparent mb-8 md:mb-12"
            >
              <p class="text-neutral-300 leading-relaxed font-medium text-sm">
                We believe kids learn by example, and there's no better example than a hardworking parent. By bringing your mini-me to the gym, you're showing them the value of <strong class="text-white">fitness, community, and perseverance</strong>. Plus, it's a great way to bond and create lifelong healthy habits.
              </p>
            </Motion.div>

            <Motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              href="#contact"
              class="group relative inline-flex items-center justify-center font-black tracking-[0.2em] uppercase text-xs px-8 py-4 bg-[var(--gold)] text-black overflow-hidden transition-transform hover:scale-105 active:scale-95"
            >
              <span class="relative z-10">Bring the Family</span>
              <div class="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </Motion.a>
          </div>

          {/* Right: Photo + feature cards */}
          <div class="space-y-6">
            <Motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.25, easing: [0.16, 1, 0.3, 1] }}
              class="relative overflow-hidden border border-neutral-800 bg-[var(--surface-2)] min-h-[240px]"
            >
              <img
                src={familyPhoto}
                alt="Valhalla Strength Gym family-friendly training space"
                class="absolute inset-0 h-full w-full object-cover scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-br from-black/20 via-black/45 to-black/85" />
              <div class="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
                <div class="flex flex-wrap gap-2">
                  <span class="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/25 bg-black/40 px-3 py-1 text-[10px] font-bold tracking-[0.3em] uppercase text-[var(--gold)] backdrop-blur-md">
                    <BadgeCheck class="w-3.5 h-3.5" /> Family Friendly
                  </span>
                  <span class="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold tracking-[0.3em] uppercase text-neutral-300 backdrop-blur-md">
                    No daycare
                  </span>
                </div>

                <div class="max-w-md">
                  <p class="text-[10px] font-bold tracking-[0.35em] uppercase text-neutral-400 mb-2">Little Vikings</p>
                  <h3 class="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white mb-3">
                    Safe space for your mini-me
                  </h3>
                  <p class="text-sm md:text-base text-neutral-300 leading-relaxed">
                    A calm, contained spot for kids to play, relax, and stay close while you train.
                  </p>
                </div>
              </div>
            </Motion.div>

            <div class="grid grid-cols-2 gap-px bg-neutral-900 border border-neutral-800">
              {FEATURES.map((f, i) => (
                <Motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isVisible() ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6, delay: 0.1 * i + 0.35, easing: [0.16, 1, 0.3, 1] }}
                  class="group p-8 md:p-10 bg-[var(--surface-2)] flex flex-col gap-4 relative overflow-hidden transition-colors duration-300 hover:bg-neutral-900"
                >
                  {/* Icon */}
                  <span class="mb-4 text-neutral-500 group-hover:text-[var(--gold)] group-hover:scale-110 transition-all duration-500 inline-block">{f.icon}</span>
                  <div>
                    <h4 class="text-sm font-black uppercase tracking-[0.1em] text-white mb-2 group-hover:text-[var(--gold)] transition-colors duration-300">
                      {f.title}
                    </h4>
                    <p class="text-xs text-neutral-400 leading-relaxed font-medium">
                      {f.desc}
                    </p>
                  </div>
                  {/* Hover line */}
                  <div class="absolute bottom-0 left-0 h-1 bg-[var(--gold)] w-0 group-hover:w-full transition-all duration-500 ease-out" />
                </Motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
