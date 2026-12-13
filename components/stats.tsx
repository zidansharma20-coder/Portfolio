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
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#4a4a4a]/60 bg-black py-16 text-white md:py-20"
      aria-label="Statistics"
    >
      <div className="grid w-full grid-cols-2 gap-x-6 gap-y-12 px-3 sm:px-5 md:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.id || stat.label} delay={i * 90} className="text-center">
            <p className="text-5xl font-normal tracking-tight text-white md:text-6xl lg:text-7xl">
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                active={hasEntered}
              />
            </p>
            <p className="mt-3 text-xs uppercase tracking-wider text-[#9e9e9e] md:text-sm">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
