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
  { label: 'Visual Design', icon: Palette, accent: '#b6f42c', angle: 0 },
  { label: 'Art Direction', icon: Compass, accent: '#d9f99d', angle: 60 },
  { label: 'Creative Concepting', icon: Lightbulb, accent: '#ecfccb', angle: 120 },
  { label: 'Typography', icon: Type, accent: '#b6f42c', angle: 180 },
  { label: 'Composition', icon: Frame, accent: '#a3e635', angle: 240 },
  { label: 'Branding', icon: Layers, accent: '#bef264', angle: 300 },
]

const ORBIT_DURATION = 34

export function Skills() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-transparent px-4 py-16 text-white sm:px-6 md:px-8 md:py-20"
      aria-label="Skills"
    >
      {/* Eyebrow + Section Headline */}
      <Reveal className="mb-10">
        <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#b6f42c]">
          <span className="size-1.5 rounded-full bg-[#b6f42c]" />
          <span>Capabilities</span>
        </div>
        <h2 className="text-balance text-[22px] font-normal leading-[1.16] tracking-[-0.02em] text-[#b6f42c] sm:text-[28px] md:text-[34px]">
          Skills &amp; direction
        </h2>
      </Reveal>

      {/* Orbital Solar System */}
      <div className="relative mx-auto flex h-[440px] w-full max-w-4xl items-center justify-center sm:h-[580px] md:h-[640px]">
        {/* Concentric Orbital Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="size-[220px] rounded-full border border-white/[0.08] sm:size-[310px] md:size-[360px]" />
          <div className="absolute size-[310px] rounded-full border border-[#b6f42c]/20 sm:size-[450px] md:size-[520px]" />
          <div className="absolute size-[400px] rounded-full border border-white/[0.05] sm:size-[570px] md:size-[640px]" />
        </div>

        {/* Center Circle: Skill Icon */}
        <div
          className="relative z-20 flex size-24 items-center justify-center rounded-full border border-[#b6f42c]/45 shadow-[0_0_60px_rgba(182,244,44,0.18),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:size-32"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, rgba(36, 62, 18, 0.92), rgba(8, 15, 5, 0.98) 75%)',
          }}
          aria-label="Core creative skills"
        >
          <Sparkles className="size-8 text-[#b6f42c] sm:size-10" strokeWidth={1.5} />
        </div>

        {/* Rotating Orbital Ring + Counter-Rotating Badges (maintaining upright axis) */}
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
                  className="pointer-events-auto flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#0c1408] p-1 pr-3 shadow-[0_10px_28px_rgba(0,0,0,0.65)] will-change-transform transition-colors hover:border-[#b6f42c]/60 sm:p-1.5 sm:pr-3.5"
                >
                  <span
                    className="flex size-6 shrink-0 items-center justify-center rounded-full text-[#060b04] sm:size-7"
                    style={{ backgroundColor: skill.accent }}
                  >
                    <Icon className="size-3 sm:size-3.5" />
                  </span>
                  <span className="text-[10.5px] font-medium tracking-tight text-white sm:text-[11.5px]">
                    {skill.label}
                  </span>
                </motion.div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
