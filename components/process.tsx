'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from '@/components/reveal'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

const steps = [
  {
    number: '01',
    left: 'Discover',
    right: 'Brief',
    description: 'Understand the idea, audience and objective.',
  },
  {
    number: '02',
    left: 'Concept',
    right: 'Direction',
    description: 'Turn the brief into a strong visual direction.',
  },
  {
    number: '03',
    left: 'Visualize',
    right: 'Craft',
    description: 'Build and refine the visual experience.',
  },
  {
    number: '04',
    left: '',
    right: 'Deliver',
    description: 'Create polished, purposeful final work.',
  },
]

export function Process() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="process"
      className="relative w-full overflow-hidden bg-transparent px-4 py-16 text-white sm:px-6 md:px-8 md:py-24"
    >
      <div className="relative z-10 w-full">
        {/* Eyebrow + Section Headline */}
        <Reveal className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#b6f42c]">
            <span className="size-1.5 rounded-full bg-[#b6f42c]" />
            <span>Process</span>
          </div>
          <h2 className="text-balance text-[22px] font-normal leading-[1.16] tracking-[-0.02em] text-[#b6f42c] sm:text-[28px] md:text-[34px]">
            Creative process
          </h2>
        </Reveal>

        {/* Architectural Hairline Poster Grid */}
        <div className="border-x border-b border-white/15">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: FRAMER_EASE,
              }}
              className="group relative border-t border-white/15 px-2 py-2 sm:px-4 sm:py-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                {/* Left giant word */}
                {step.left ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-[clamp(2.75rem,9.8vw,8.25rem)] font-normal leading-[0.86] tracking-[-0.045em] text-[#d9f99d] transition-colors duration-300 group-hover:text-[#b6f42c]">
                      {step.left}
                    </span>
                    <span className="text-[11px] font-mono text-[#b6f42c]/80">
                      ({step.number})
                    </span>
                  </div>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {/* Center micro-note on row 3 matching reference */}
                {idx === 2 && (
                  <div className="hidden max-w-[170px] flex-col text-[11px] leading-[1.35] text-white/75 lg:flex">
                    <span>Read it again</span>
                    <span>every step of the craft</span>
                    <span className="mt-1.5 font-mono text-[10px] text-[#b6f42c]">
                      01 — 04
                    </span>
                  </div>
                )}

                {/* Right giant word + inline step description */}
                <div className="ml-auto flex items-baseline gap-2.5 text-right">
                  <span className="hidden max-w-[160px] text-left text-[11px] leading-[1.35] text-[#8d9984] transition-colors group-hover:text-white/90 md:inline-block">
                    {step.description}
                  </span>
                  {!step.left && (
                    <span className="text-[11px] font-mono text-[#b6f42c]/80">
                      ({step.number})
                    </span>
                  )}
                  <span className="text-[clamp(2.75rem,9.8vw,8.25rem)] font-normal leading-[0.86] tracking-[-0.045em] text-[#d9f99d] transition-colors duration-300 group-hover:text-[#b6f42c]">
                    {step.right}
                  </span>
                </div>
              </div>

              {/* Mobile step description */}
              <p className="mt-2 text-[11px] leading-[1.4] text-[#8d9984] md:hidden">
                ({step.number}) {step.description}
              </p>
            </motion.div>
          ))}

          {/* Bottom-right editorial caption inside the grid */}
          <Reveal delay={160} className="border-t border-white/15 px-3 py-8 sm:px-6 md:py-12">
            <div className="ml-auto max-w-sm">
              <p className="text-[12px] font-normal leading-[1.55] text-[#d9f99d]/85 sm:text-[13px]">
                Every project moves through deliberate stages—from understanding the core
                objective and shaping visual direction to refining every detail for lasting
                impact.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
