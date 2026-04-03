import { Motion } from "@motionone/solid"
import TiltCard from "./TiltCard"
import TextReveal from "./TextReveal"
import { createInView } from "../hooks/createInView"

interface Plan {
  name: string
  price: string
  period: string
  note?: string
  features: string[]
  cta: string
  href: string
  featured?: boolean
}

const PLANS: Plan[] = [
  {
    name: "Monthly Membership",
    price: "$70",
    period: "/ month",
    note: "+ $25 one-time keyfob fee",
    features: [
      "24/7/365 access via keyfob",
      "Full use of all equipment",
      "Private gym — no crowds",
      "No cancellation fee",
      "No BS equipment fees",
      "Strong community",
    ],
    cta: "Join Now",
    href: "https://www.valhallastrengthgym.fitness/store/p/valhalla-gym-membership",
    featured: true,
  },
  {
    name: "Day Pass",
    price: "$15",
    period: "/ visit",
    note: "Must schedule in advance",
    features: [
      "Single visit access",
      "Scheduled with a member",
      "Full equipment access",
      "Great way to try us out",
    ],
    cta: "Schedule a Pass",
    href: "#contact",
    featured: false,
  },
  {
    name: "Valhalla Merch",
    price: "$25",
    period: "",
    note: "Rep the brand",
    features: [
      "Premium quality tee",
      "Valhalla logo",
      "Limited availability",
      "Support the gym",
    ],
    cta: "Shop Merch",
    href: "https://www.valhallastrengthgym.fitness/store/p/valhalla-shirt",
    featured: false,
  },
]

export default function Pricing() {
  const { setRef, isVisible } = createInView()

  return (
    <section ref={setRef} id="pricing" class="py-16 md:py-24 lg:py-40 px-6 bg-[var(--surface)] relative">
      <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/20 to-transparent" />

      <div class="max-w-7xl mx-auto relative z-10">
        <div class="text-center mb-10 md:mb-16 lg:mb-24">
          <Motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            class="text-[10px] font-bold tracking-[0.4em] uppercase mb-6 text-[var(--gold)]"
          >
            Simple Pricing
          </Motion.p>
          <Motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible() ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.1, easing: [0.16, 1, 0.3, 1] }}
            class="text-4xl md:text-5xl lg:text-7xl font-black uppercase mb-4 md:mb-8 tracking-tighter"
          >
            <TextReveal class="text-white">No BS.</TextReveal>
          </Motion.h2>
          <Motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            class="text-neutral-300 max-w-xl mx-auto text-lg leading-relaxed font-medium"
          >
            One flat rate. No hidden fees, no long-term contracts, no equipment surcharges. $70 a month. That's it.
          </Motion.p>
        </div>

        <div class="grid lg:grid-cols-[0.92fr_1.22fr_0.92fr] gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto">
          {PLANS.map((plan, i) => {
            // Desktop: Day Pass | Membership | Merch (center spotlight)
            // Mobile: Membership first (most important)
            const desktopOrder = plan.featured ? 1 : (i === 1 ? 0 : 2)
            
            return (
              <Motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.8, delay: 0.2 + (0.1 * desktopOrder), easing: [0.16, 1, 0.3, 1] }}
                class={`${plan.featured ? "lg:z-10 -order-1 lg:order-[1]" : `lg:z-0 lg:py-8 lg:opacity-90 order-${i + 1} lg:order-[${desktopOrder}]`}`}
              >
                <TiltCard maxTilt={plan.featured ? 3 : 6}>
                  <PlanCard plan={plan} />
                </TiltCard>
              </Motion.div>
            )
          })}
        </div>

        <Motion.p
          initial={{ opacity: 0 }}
          animate={isVisible() ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          class="text-center text-neutral-500 text-sm mt-20 font-medium"
        >
          Drop-ins and tours by appointment only. Contact us to schedule.
        </Motion.p>
      </div>
    </section>
  )
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      class={`relative flex flex-col p-10 h-full transition-all duration-500 group overflow-hidden ${
        plan.featured
          ? "bg-[var(--surface-2)] border-[var(--gold)]/50 hover:border-[var(--gold)] shadow-[0_0_80px_rgba(201,168,76,0.05)] hover:shadow-[0_0_100px_rgba(201,168,76,0.1)] lg:-mt-6 lg:-mb-6 lg:scale-[1.03] z-10 min-h-[540px]"
          : "bg-neutral-900/50 border-neutral-800/50 hover:bg-neutral-900 hover:border-neutral-700 min-h-[500px]"
      } border`}
    >
      {/* Background glow for featured */}
      {plan.featured && (
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.1)_0%,transparent_70%)] pointer-events-none" />
      )}

      {plan.featured && (
        <div class="absolute top-0 right-0">
          <div class="bg-[var(--gold)] text-black text-[10px] font-black tracking-[0.2em] uppercase px-4 py-1.5 shadow-lg">
            Most Popular
          </div>
        </div>
      )}

      <div class="mb-10 relative z-10">
        <h3 class={`text-xs font-bold tracking-[0.3em] uppercase mb-4 ${plan.featured ? "text-[var(--gold)]" : "text-neutral-400"}`}>
          {plan.name}
        </h3>
        <div class="flex items-baseline gap-2">
          <span class="text-[4.35rem] md:text-7xl leading-none font-black tracking-[-0.06em] text-white">
            {plan.price}
          </span>
          <span class="text-neutral-400 text-[11px] font-bold tracking-[0.34em] uppercase">{plan.period}</span>
        </div>
        {plan.note && (
          <p class="text-xs font-medium text-neutral-400 mt-3 flex items-center gap-2">
            <span class="w-1 h-1 rounded-full bg-neutral-600" />
            {plan.note}
          </p>
        )}
      </div>

      <ul class="flex flex-col gap-4 mb-12 flex-1 relative z-10">
        {plan.features.map((f, i) => (
          <li class="flex items-start gap-4 text-sm text-neutral-300 font-medium group/item">
            <svg
              class={`w-5 h-5 shrink-0 transition-transform duration-300 group-hover/item:scale-125 ${plan.featured ? "text-[var(--gold)]" : "text-neutral-500"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            <span class="pt-0.5">{f}</span>
          </li>
        ))}
      </ul>

      <a
        href={plan.href}
        target={plan.href.startsWith("http") ? "_blank" : undefined}
        rel={plan.href.startsWith("http") ? "noopener noreferrer" : undefined}
        class={`relative z-10 block text-center font-black tracking-[0.2em] uppercase text-xs py-5 overflow-hidden group/btn transition-transform duration-300 active:scale-95 ${
          plan.featured
            ? "bg-[var(--gold)] text-black"
            : "bg-white text-black"
        }`}
      >
        <span class="relative z-10">{plan.cta}</span>
        <div class="absolute inset-0 bg-black/10 translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
      </a>
    </div>
  )
}
