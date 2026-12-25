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
      className="relative w-full overflow-hidden bg-transparent px-[32px] py-[40px] max-[700px]:px-[20px]"
    >
      <div className="relative">
        <Reveal className="relative z-[1]">
          <p className="sec-label">/Process.</p>
          <h2 className="sec-headline mt-[22px] mb-[40px] max-[700px]:!text-[28px]">
            Creative process
          </h2>
        </Reveal>
      </div>

      {/* Architectural Hairline Poster Grid */}
      <div className="relative z-[1] border-x border-b border-[rgba(19,19,19,0.17)]">
        {steps.map((step, idx) => (
          <motion.div
            key={step.number}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              delay: idx * 0.08,
              ease: FRAMER_EASE,
            }}
            className="relative px-2 py-2 sm:px-4 sm:py-3"
          >
            {/* Scroll-drawn top hairline */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: FRAMER_EASE,
              }}
              className="absolute inset-x-0 top-0 h-px origin-left bg-[rgba(19,19,19,0.17)]"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              {step.left ? (
                <div className="flex items-baseline gap-2">
                  <span className="text-[clamp(2.75rem,9.8vw,8.25rem)] font-medium leading-[0.86] tracking-[-0.045em] text-[var(--text)]">
                    {step.left}
                  </span>
                  <span className="item-body">({step.number})</span>
                </div>
              ) : (
                <div className="hidden sm:block" />
              )}

              {idx === 2 && (
                <div className="hidden max-w-[170px] flex-col lg:flex">
                  <span className="item-body">Read it again</span>
                  <span className="item-body">every step of the craft</span>
                  <span className="item-title mt-1.5">01 — 04</span>
                </div>
              )}

              <div className="ml-auto flex items-baseline gap-2.5 text-right">
                <span className="item-body hidden max-w-[200px] text-left md:inline-block">
                  {step.description}
                </span>
                {!step.left && (
                  <span className="item-body">({step.number})</span>
                )}
                <span className="text-[clamp(2.75rem,9.8vw,8.25rem)] font-medium leading-[0.86] tracking-[-0.045em] text-[var(--text)]">
                  {step.right}
                </span>
              </div>
            </div>

            <p className="item-body mt-2 md:hidden">
              ({step.number}) {step.description}
            </p>
          </motion.div>
        ))}

        <Reveal delay={160} className="border-t border-[rgba(19,19,19,0.17)] px-3 py-8 sm:px-6 md:py-12">
          <div className="ml-auto max-w-sm">
            <p className="item-body">
              Every project moves through deliberate stages—from understanding the core
              objective and shaping visual direction to refining every detail for lasting
              impact.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
