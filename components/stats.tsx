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
    <span
      className="tabular-nums"
      style={{ fontFamily: '"Neue Power Ultra", "Neue Power Ultra Placeholder", sans-serif' }}
    >
      {count}
      {suffix}
    </span>
  )
}

export function Stats({ items = [] }: { items?: StatItem[] }) {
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

  return (
    <section
      ref={sectionRef}
      className="w-full bg-black px-3 py-20 text-white sm:px-5 md:py-28"
      aria-label="Statistics"
    >
      {/* Top 3-part header matching Helium Haze screenshot */}
      <Reveal>
        <div
          className="grid w-full grid-cols-3 items-baseline text-2xl font-normal uppercase leading-none tracking-[0.04em] text-white sm:text-3xl md:grid-cols-4 md:text-[36px]"
          style={{ fontFamily: 'var(--font-display-medium)' }}
        >
          <span className="md:col-span-2">Impact</span>
          <span className="text-center md:col-span-1 md:text-left">&amp;</span>
          <span className="text-right md:col-span-1">Milestones</span>
        </div>
      </Reveal>

      {/* Bottom 4-column asymmetric grid matching .framer-y7uqdz */}
      <div className="mt-6 grid w-full grid-cols-1 gap-8 md:grid-cols-4 md:gap-0">
        {/* Left description column */}
        <Reveal delay={80} className="md:col-span-1 md:pr-6">
          <p className="text-[13px] leading-[1.35em] tracking-[-0.01em] text-[#9e9e9e] md:text-[14px]">
            A measurable look at the visual projects, creative collaborations, and brand campaigns
            crafted over the years.
          </p>
        </Reveal>

        {/* Spacer column */}
        <div className="hidden md:col-span-1 md:block" aria-hidden="true" />

        {/* Right stacked stats list (col-span-2, offset down like .framer-vzfv1a) */}
        <div className="flex flex-col gap-3 pt-4 md:col-span-2 md:pt-28">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.id || stat.label}
              delay={i * 80}
              className="flex items-baseline gap-4"
            >
              <span className="min-w-[4.5rem] text-2xl font-normal tracking-tight text-white sm:text-3xl md:text-4xl">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  active={hasEntered}
                />
              </span>
              <span className="text-base font-normal uppercase tracking-[0.04em] text-white sm:text-lg md:text-xl">
                {stat.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
