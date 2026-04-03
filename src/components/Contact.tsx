import { Motion } from "@motionone/solid"
import TextReveal from "./TextReveal"
import { createInView } from "../hooks/createInView"

export default function Contact() {
  const { setRef, isVisible } = createInView()

  const contacts = [
    { name: "Michelle", phone: "801-360-5681", role: "Member Services" },
    { name: "Niko", phone: "801-427-5530", role: "Owner" },
  ]

  return (
    <section ref={setRef} id="contact" class="py-40 px-6 bg-black relative overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,168,76,0.03)_0%,transparent_50%)] pointer-events-none" />

      {/* Animated background particles effect */}
      <Motion.div
        animate={isVisible() ? { opacity: [0.02, 0.06, 0.02] } : { opacity: 0 }}
        transition={{ duration: 6, repeat: Infinity, easing: "ease-in-out" }}
        class="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)" }}
      />

      <div class="max-w-7xl mx-auto relative z-10">
        <div class="grid lg:grid-cols-2 gap-24 items-start">
          {/* Left: copy */}
          <div>
            <Motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              class="text-[10px] font-bold tracking-[0.4em] uppercase mb-6 text-[var(--gold)] flex items-center gap-4"
            >
              <span class="w-8 h-px bg-[var(--gold)]" /> Get In Touch
            </Motion.p>
            <h2 class="text-6xl md:text-8xl font-black uppercase leading-[0.9] mb-10 tracking-tighter">
              <TextReveal class="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">
                Ready to
              </TextReveal>
              <br />
              <TextReveal delay={0.12} class="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">
                Train?
              </TextReveal>
            </h2>
            <Motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              class="text-neutral-400 leading-relaxed mb-10 text-lg max-w-lg font-medium"
            >
              Drop-ins and tours are by appointment only. Because Valhalla is a
              private access gym, reach out to schedule a time. We'll get you
              set up with a keyfob and show you around.
            </Motion.p>

            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              class="flex flex-wrap gap-3 mb-12"
            >
              {['Text or call', 'Appointments only', 'Keyfob walkthrough'].map((chip) => (
                <span class="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-bold tracking-[0.28em] uppercase text-neutral-200 backdrop-blur-md">
                  {chip}
                </span>
              ))}
            </Motion.div>

            <div class="flex flex-col gap-6 relative">
              <div class="absolute -left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--gold)]/20 to-transparent hidden lg:block" />
              {contacts.map((c, i) => (
                <Motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible() ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 0.4 + (0.1 * i), easing: [0.16, 1, 0.3, 1] }}
                  href={`tel:${c.phone.replace(/-/g, "")}`}
                  class="flex items-center gap-8 p-8 border border-neutral-800/50 bg-neutral-900/30 hover:bg-neutral-900 group transition-all duration-500 relative overflow-hidden"
                >
                  <div class="absolute inset-0 bg-gradient-to-r from-[var(--gold)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div class="absolute left-0 top-0 bottom-0 w-1 bg-[var(--gold)] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />

                  <div class="w-14 h-14 flex items-center justify-center shrink-0 rounded-full border border-[var(--gold)]/20 bg-black group-hover:border-[var(--gold)]/50 transition-colors duration-500">
                    <svg
                      class="w-6 h-6 text-[var(--gold)]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-2xl font-black uppercase tracking-tight text-white group-hover:text-[var(--gold)] transition-colors duration-300">
                      {c.name}
                    </p>
                    <p class="text-[10px] font-bold tracking-[0.3em] uppercase text-neutral-500 mt-1 mb-2">{c.role}</p>
                    <p class="text-sm font-mono text-[var(--gold)]/80 group-hover:text-[var(--gold)] transition-colors duration-300">
                      {c.phone}
                    </p>
                  </div>
                </Motion.a>
              ))}
            </div>
          </div>

          {/* Right: info card with glow border */}
          <Motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible() ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.5, easing: [0.16, 1, 0.3, 1] }}
            class="p-12 border border-[var(--gold)]/20 bg-[var(--surface-2)] relative overflow-hidden group/card"
          >
            {/* Animated border glow */}
            <div class="absolute inset-0 rounded-[inherit] opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none"
              style={{
                background: "linear-gradient(135deg, rgba(201,168,76,0.1), transparent 40%, transparent 60%, rgba(201,168,76,0.1))",
              }}
            />
            <div class="absolute top-0 right-0 w-32 h-32 bg-[var(--gold)]/5 blur-3xl rounded-full" />

            <h3 class="text-xs font-bold tracking-[0.3em] uppercase text-[var(--gold)] mb-10 flex items-center gap-4">
              <span class="w-4 h-px bg-[var(--gold)]" /> Hours & Access
            </h3>

            <div class="flex flex-col gap-10">
              <div class="flex gap-6 group">
                <div class="w-12 h-12 flex items-center justify-center shrink-0 border border-neutral-700/50 rounded-full group-hover:border-[var(--gold)]/50 transition-colors duration-300 bg-black mt-1">
                  <svg class="w-5 h-5 text-white group-hover:text-[var(--gold)] transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p class="text-xl font-black uppercase tracking-tight text-white mb-2">24/7/365</p>
                  <p class="text-sm text-neutral-400 font-medium leading-relaxed">
                    Members have unrestricted access via keyfob, every day of the year.
                  </p>
                </div>
              </div>

              <div class="flex gap-6 group">
                <div class="w-12 h-12 flex items-center justify-center shrink-0 border border-neutral-700/50 rounded-full group-hover:border-[var(--gold)]/50 transition-colors duration-300 bg-black mt-1">
                  <svg class="w-5 h-5 text-white group-hover:text-[var(--gold)] transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <p class="text-xl font-black uppercase tracking-tight text-white mb-2">Private Access Only</p>
                  <p class="text-sm text-neutral-400 font-medium leading-relaxed">
                    The gym is locked 24/7. Drop-ins and tours must be scheduled in advance.
                  </p>
                </div>
              </div>

              <div class="flex gap-6 group">
                <div class="w-12 h-12 flex items-center justify-center shrink-0 border border-neutral-700/50 rounded-full group-hover:border-[var(--gold)]/50 transition-colors duration-300 bg-black mt-1">
                  <svg class="w-5 h-5 text-white group-hover:text-[var(--gold)] transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p class="text-xl font-black uppercase tracking-tight text-white mb-2">American Fork, Utah</p>
                  <p class="text-sm text-neutral-400 font-medium leading-relaxed">
                    The best private strength gym in Utah County.
                  </p>
                </div>
              </div>
            </div>

            <div class="mt-12 p-6 border-l-2 border-[var(--gold)] bg-gradient-to-r from-[var(--gold)]/10 to-transparent">
              <p class="text-sm text-neutral-300 leading-relaxed font-medium">
                <strong class="text-white font-bold tracking-wide uppercase">Ready to join?</strong><br/><br/>Call or text either number
                above and we'll get you set up with a keyfob and walk you through everything.
              </p>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  )
}
