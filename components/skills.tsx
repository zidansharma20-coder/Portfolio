'use client'

import { motion, useReducedMotion } from 'framer-motion'
import {
  Compass,
  Frame,
  Layers,
  Lightbulb,
  Palette,
  Sparkles,
  Type,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const skills = [
  { label: 'Visual Design', icon: Palette, angle: 0 },
  { label: 'Art Direction', icon: Compass, angle: 60 },
  { label: 'Creative Concepting', icon: Lightbulb, angle: 120 },
  { label: 'Typography', icon: Type, angle: 180 },
  { label: 'Composition', icon: Frame, angle: 240 },
  { label: 'Branding', icon: Layers, angle: 300 },
]

const ORBIT_DURATION = 34

export function Skills() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-transparent px-[32px] py-[40px] max-[700px]:px-[20px]"
      aria-label="Skills"
    >
      <div className="relative">
        <Reveal className="relative z-[1]">
          <p className="sec-label">/Skills.</p>
          <h2 className="sec-headline mt-[22px] mb-[40px] max-[700px]:!text-[28px]">
            Skills &amp; direction
          </h2>
        </Reveal>
      </div>

      {/* Orbital Solar System */}
      <div className="relative z-[1] mx-auto flex h-[410px] w-full max-w-4xl items-center justify-center sm:h-[520px] md:h-[580px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="size-[220px] border border-[var(--line-light)] sm:size-[310px] md:size-[360px]" />
          <div className="absolute size-[310px] border border-[var(--text)]/20 sm:size-[450px] md:size-[520px]" />
          <div className="absolute size-[400px] border border-[var(--line-light)] sm:size-[570px] md:size-[640px]" />
        </div>

        <div
          className="relative z-20 flex size-24 items-center justify-center rounded-none border border-[var(--text)] bg-[var(--bg)] sm:size-32"
          aria-label="Core creative skills"
        >
          <Sparkles className="size-8 text-[var(--text)] sm:size-10" strokeWidth={1.5} />
        </div>

        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: ORBIT_DURATION, repeat: Infinity, ease: 'linear' }
          }
          className="pointer-events-none absolute z-30 size-[310px] will-change-transform sm:size-[450px] md:size-[520px]"
        >
          {skills.map((skill) => {
            const Icon = skill.icon
            const rad = (skill.angle * Math.PI) / 180
            const xPct = 50 + 50 * Math.cos(rad)
            const yPct = 50 + 50 * Math.sin(rad)

            return (
              <div
                key={skill.label}
                style={{ left: `${xPct}%`, top: `${yPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: ORBIT_DURATION, repeat: Infinity, ease: 'linear' }
                  }
                  className="pointer-events-auto flex items-center gap-2 whitespace-nowrap rounded-none border border-[var(--text)]/20 bg-[var(--bg)] p-1 pr-3 will-change-transform sm:p-1.5 sm:pr-3.5"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-none bg-[var(--dark)] text-[var(--on-dark)] sm:size-7">
                    <Icon className="size-3 sm:size-3.5" />
                  </span>
                  <span className="item-title">{skill.label}</span>
                </motion.div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
