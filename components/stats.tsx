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
      id="about"
      ref={sectionRef}
      className="flex w-full flex-col items-start justify-between gap-[32px] bg-transparent px-[20px] pt-[48px] pb-[24px] text-[#131313] min-[900px]:flex-row min-[900px]:gap-0 min-[900px]:px-[48px] min-[900px]:pt-[90px] min-[900px]:pb-[24px]"
      aria-label="About and Statistics"
    >
      <Reveal className="shrink-0">
        <p className="m-0 text-[32px] font-medium leading-none tracking-[-0.04em] text-[#131313]">
          /About.
        </p>
      </Reveal>

      <div className="flex w-full max-w-[750px] flex-col">
        <Reveal>
          <div className="flex flex-col gap-[20px]">
            <p className="m-0 whitespace-pre-line text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
              {headline}
            </p>
            <p className="m-0 whitespace-pre-line text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
              {subtext}
            </p>
          </div>
        </Reveal>

        <a
          href="#experience"
          className="mt-[24px] flex h-[59px] items-center gap-[12px] self-end rounded-none bg-[#131313] px-[26px] text-[20px] font-medium tracking-[-0.06em] !text-[#FFFFFF]"
        >
          <span>More about me</span>
          <span aria-hidden="true">→</span>
        </a>

        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-[var(--line-light)] pt-8 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.id || stat.label} delay={i * 80}>
              <p className="text-3xl font-medium tracking-[-0.04em] text-[#131313] sm:text-[36px]">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  active={hasEntered}
                />
              </p>
              <p className="item-body mt-1.5">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
