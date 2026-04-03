import { Motion } from "@motionone/solid"
import TextReveal from "./TextReveal"
import TiltCard from "./TiltCard"
import { createInView } from "../hooks/createInView"
import exteriorPhoto from "../assets/images/gallery-4.jpg"
import interiorPhoto from "../assets/images/gallery-3.jpg"

interface OwnerData {
  name: string
  role: string
  initial: string
  image: string
  badge: string
  focus: string
  bio: string[]
  highlights: { icon: string; text: string }[]
  phone?: string
}

const OWNERS: OwnerData[] = [
  {
    name: "Michelle",
    role: "Gym Owner & Coach",
    initial: "M",
    image: exteriorPhoto,
    badge: "Founder / Coach",
    focus: "Women • Teens • Strongman",
    bio: [
      "Mom, wife, and strength enthusiast on a mission to empower others. At Valhalla Strength Gym, we're all about finding your inner warrior — whether you're a beginner or a seasoned athlete.",
      "I love coaching, especially women and teens, and helping you crush your fitness goals is what gets me stoked. After a decade in the gym, I've learned the best way to find your confidence is to step out of your comfort zone and just start.",
    ],
    highlights: [
      { icon: "🏋️‍♀️", text: "10+ years coaching experience" },
      { icon: "💪", text: "Specializes in women & teen athletes" },
      { icon: "👟", text: "Nike team member by day" },
      { icon: "🏆", text: "Strongman competition organizer" },
    ],
    phone: "801-360-5681",
  },
  {
    name: "Niko",
    role: "Gym Owner & Strength Athlete",
    initial: "N",
    image: interiorPhoto,
    badge: "Founder / Athlete",
    focus: "Strongman • Powerlifting • Community",
    bio: [
      "Dad, husband, electrician, and force to be reckoned with. With over a decade of experience, Niko's been crushing it in strongman and powerlifting competitions, racking up 1st place medals across multiple federations.",
      "As Utah's United States Strongman State Rep, Niko's on a mission to bring top-notch, fair strongman competitions to the state. This gym is built by athletes, for athletes — where grit and dedication meet.",
    ],
    highlights: [
      { icon: "🥇", text: "Multi-federation 1st place finisher" },
      { icon: "⚡", text: "USS Utah State Rep" },
      { icon: "🔧", text: "Licensed electrician" },
      { icon: "🏈", text: "Proud girl dad & Packers fan" },
    ],
    phone: "801-427-5530",
  },
]

export default function Owners() {
  const { setRef, isVisible } = createInView()

  return (
    <section ref={setRef} id="owners" class="py-16 md:py-24 lg:py-40 px-6 bg-[var(--surface)] relative overflow-hidden">
      {/* Decorative background */}
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Ambient glow */}
      <Motion.div
        animate={isVisible() ? { opacity: [0, 0.06, 0.03] } : { opacity: 0 }}
        transition={{ duration: 5, repeat: Infinity, easing: "ease-in-out" }}
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)" }}
      />

      <div class="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div class="text-center mb-10 md:mb-16 lg:mb-24">
          <Motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            class="text-[10px] font-bold tracking-[0.4em] uppercase mb-6 text-[var(--gold)]"
          >
            The Warriors Behind Valhalla
          </Motion.p>
          <Motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible() ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.1, easing: [0.16, 1, 0.3, 1] }}
            class="text-4xl md:text-5xl lg:text-7xl font-black uppercase mb-4 md:mb-8 tracking-tighter"
          >
            <TextReveal class="text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-500">Meet Your</TextReveal>{" "}
            <TextReveal delay={0.1} class="text-[var(--gold)]">Coaches</TextReveal>
          </Motion.h2>
          <Motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            class="text-neutral-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-medium"
          >
            There's a place for everyone in Valhalla, as long as you're willing to put in the work and do your best.
          </Motion.p>
        </div>

        {/* Owner Cards */}
        <div class="grid lg:grid-cols-2 gap-6 md:gap-10">
          {OWNERS.map((owner, i) => (
            <Motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15, easing: [0.16, 1, 0.3, 1] }}
            >
              <OwnerCard owner={owner} index={i} />
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function OwnerCard({ owner, index }: { owner: OwnerData; index: number }) {
  return (
    <TiltCard maxTilt={4}>
      <div class="relative overflow-hidden border border-neutral-800/50 bg-[var(--surface-2)] group/card hover:border-neutral-700 transition-all duration-500">
        <div class="grid lg:grid-cols-[0.95fr_1.05fr]">
          {/* Visual panel */}
          <figure class="relative min-h-[200px] md:min-h-[280px] lg:min-h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-neutral-800/50">
            <img
              src={owner.image}
              alt={`${owner.name} at Valhalla Strength Gym`}
              class="absolute inset-0 h-full w-full object-cover scale-105 transition-transform duration-700 group-hover/card:scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-br from-black/15 via-black/45 to-black/85" />
            <div class="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
              <div class="flex items-center gap-3">
                <span class="inline-flex items-center rounded-full border border-[var(--gold)]/30 bg-black/35 px-3 py-1 text-[10px] font-bold tracking-[0.3em] uppercase text-[var(--gold)] backdrop-blur-md">
                  {owner.badge}
                </span>
              </div>

              <div class="space-y-5">
                <div class="inline-flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
                  <span class="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--gold)]/35 bg-black/35 text-3xl font-black text-[var(--gold)]">
                    {owner.initial}
                  </span>
                  <div>
                    <p class="text-[10px] font-bold tracking-[0.35em] uppercase text-neutral-400">Feature focus</p>
                    <p class="text-sm font-semibold text-white">{owner.focus}</p>
                  </div>
                </div>
              </div>
            </div>
          </figure>

          {/* Content */}
          <div class="relative p-6 md:p-10 lg:p-12">
            <div
              class="absolute top-0 right-0 w-28 h-28 pointer-events-none"
              style={{
                background:
                  index === 0
                    ? "linear-gradient(225deg, rgba(201,168,76,0.10) 0%, transparent 60%)"
                    : "linear-gradient(225deg, rgba(201,168,76,0.06) 0%, transparent 60%)",
              }}
            />

            <div class="flex flex-col gap-4 mb-8">
              <h3 class="text-3xl md:text-4xl font-black uppercase tracking-tight text-white group-hover/card:text-[var(--gold)] transition-colors duration-300">
                {owner.name}
              </h3>
              <div class="flex flex-wrap items-center gap-4">
                <p class="text-[10px] font-bold tracking-[0.3em] uppercase text-[var(--gold)]/80">
                  {owner.role}
                </p>
                {owner.phone && (
                  <a
                    href={`tel:${owner.phone.replace(/-/g, "")}`}
                    class="text-sm font-mono text-neutral-500 hover:text-[var(--gold)] transition-colors duration-300"
                  >
                    {owner.phone}
                  </a>
                )}
              </div>
            </div>

            <div class="space-y-4 mb-8">
              {owner.bio.map(p => (
                <p class="text-neutral-400 leading-relaxed font-medium">{p}</p>
              ))}
            </div>

            <div class="rounded-2xl border border-neutral-800/60 bg-black/25 p-5 mb-8">
              <p class="text-xs font-bold tracking-[0.3em] uppercase text-[var(--gold)]/80 mb-2">Why people train here</p>
              <p class="text-sm leading-relaxed text-neutral-300">
                {owner.name === "Michelle"
                  ? "Come train with us, find your community, and discover your strength."
                  : "Built by athletes, for athletes — where grit and dedication meet."}
              </p>
            </div>

            <div class="grid grid-cols-2 gap-2 md:gap-4">
              {owner.highlights.map(h => (
                <div class="flex items-center gap-2 md:gap-3 p-2.5 md:p-4 bg-neutral-900/60 border border-neutral-800/40 hover:border-[var(--gold)]/20 hover:bg-neutral-900 transition-all duration-300 group/item">
                  <span class="text-lg md:text-xl shrink-0">{h.icon}</span>
                  <span class="text-[10px] md:text-xs font-bold tracking-wide text-neutral-300 uppercase leading-tight">{h.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom glow line */}
        <div class="absolute bottom-0 left-0 h-1 bg-[var(--gold)] w-0 group-hover/card:w-full transition-all duration-700 ease-out" />
      </div>
    </TiltCard>
  )
}
