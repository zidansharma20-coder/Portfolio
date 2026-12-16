'use client'

import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/reveal'

export type StatItem = {
  id?: string
  target: number
  suffix: string
  label: string
}

const defaultStats: StatItem[] = [
  { target: 50, suffix: '+', label: 'Visual Projects' },
  { target: 25, suffix: '+', label: 'Creative Collaborations' },
  { target: 10, suffix: '+', label: 'Brands & Campaigns' },
  { target: 5, suffix: '+', label: 'Years Exploring Visuals' },
]

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: number
  suffix: string
  active: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setCount(target)
      return
    }

    const duration = 1400
    const start = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [active, target])

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  )
}

export function Stats({
  items = [],
  profile,
}: {
  items?: StatItem[]
  profile?: any
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const [hasEntered, setHasEntered] = useState(false)

  const stats = items.length > 0 ? items : defaultStats

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const headline =
    profile?.aboutText?.trim() ||
    'Creating striking visuals, compositions and creative experiences that stand out.'
  const subtext =
    profile?.bio?.trim() ||
    'From concept development to final art direction, every visual system is crafted to help brands, campaigns, and ideas communicate with clarity and impact.'

  return (
    <section
      ref={sectionRef}
      className="w-full bg-transparent px-4 py-16 text-white sm:px-6 md:px-8 md:py-20"
      aria-label="Overview and Statistics"
    >
      <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-12">
        {/* Left label */}
        <Reveal className="md:col-span-4">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#b6f42c]">
            <span className="size-1.5 rounded-full bg-[#b6f42c]" />
            <span>Overview</span>
          </div>
        </Reveal>

        {/* Right statement + description + lime-green counters */}
        <div className="md:col-span-8">
          <Reveal>
            <h2 className="max-w-3xl text-balance text-[22px] font-normal leading-[1.16] tracking-[-0.02em] text-[#b6f42c] sm:text-[28px] md:text-[34px]">
              {headline}
            </h2>
            <p className="mt-4 max-w-2xl text-[13px] font-normal leading-[1.55] text-[#8d9984] sm:text-[14px]">
              {subtext}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.id || stat.label} delay={i * 80}>
                <p className="text-3xl font-normal tracking-[-0.02em] text-[#b6f42c] sm:text-[36px]">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    active={hasEntered}
                  />
                </p>
                <p className="mt-1.5 text-xs font-normal leading-snug text-[#8d9984]">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
