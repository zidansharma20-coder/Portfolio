'use client'

import { useEffect, useRef, useState } from 'react'

export type ExperienceItem = {
  id: string
  period: string
  role: string
  company: string
  description: string
}

function splitPeriod(period: string): [string, string | null] {
  const parts = period.split(/\s*[-–/]\s*/)
  if (parts.length >= 2) {
    return [parts[0].trim(), parts.slice(1).join(' / ').trim()]
  }
  return [period.trim(), null]
}

const ACTIVE = '#0b0b0b'
const INACTIVE = '#9b9b9b'
const FOCUS = 0.6 // a row becomes the target when its top passes 60% of the screen
const REVEAL_LINE = 0.92 // a row starts to appear when its top passes 92% of the screen
const REVEAL_MS = 110 // gap between rows appearing (small = fills in fast)
const ACTIVE_MS = 380 // time per highlight step: higher = slower, lower = faster

export function Experience({ items = [] }: { items?: ExperienceItem[] }) {
  const [activeIndex, setActiveIndex] = useState(-1) // -1 = nothing active yet
  const [revealedCount, setRevealedCount] = useState(0)
  const rowRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    if (items.length === 0) return

    let targetActive = -1
    let targetReveal = 0
    let activeNow = -1
    let revealNow = 0
    let revealTimer: ReturnType<typeof setTimeout> | null = null
    let activeTimer: ReturnType<typeof setTimeout> | null = null

    const isAbove = (i: number) => {
      const el = rowRefs.current[i]
      return !!el && el.getBoundingClientRect().bottom < 0
    }
    const isBelow = (i: number) => {
      const el = rowRefs.current[i]
      return !!el && el.getBoundingClientRect().top > window.innerHeight
    }
    const activeGoal = () => Math.min(targetActive, revealNow - 1)

    // ACTIVE: moves one row at a time, but skips rows that are off screen
    const activeStep = () => {
      activeTimer = null
      const goal = activeGoal()

      if (activeNow < goal) {
        let next = activeNow + 1
        while (next < goal && isAbove(next)) next++
        activeNow = next
      } else if (activeNow > goal) {
        let next = activeNow - 1
        while (next > goal && isBelow(next)) next--
        activeNow = next
      }

      setActiveIndex(activeNow)
      if (activeNow !== activeGoal()) {
        activeTimer = setTimeout(activeStep, ACTIVE_MS)
      }
    }

    const pumpActive = () => {
      if (activeTimer === null && activeNow !== activeGoal()) activeStep()
    }

    // REVEAL: rows already above the screen appear instantly,
    // visible rows appear quickly one after another
    const revealStep = () => {
      revealTimer = null

      while (revealNow < targetReveal && isAbove(revealNow)) revealNow++
      if (revealNow < targetReveal) revealNow++

      setRevealedCount(revealNow)
      pumpActive()

      if (revealNow < targetReveal) {
        revealTimer = setTimeout(revealStep, REVEAL_MS)
      }
    }

    const pumpReveal = () => {
      if (revealTimer === null && revealNow < targetReveal) revealStep()
    }

    let ticking = false

    const measure = () => {
      ticking = false
      const h = window.innerHeight
      let active = -1
      let reveal = 0

      rowRefs.current.forEach((el, i) => {
        if (!el) return
        const top = el.getBoundingClientRect().top
        if (top <= h * FOCUS) active = i
        if (top <= h * REVEAL_LINE) reveal = i + 1
      })

      targetActive = active
      targetReveal = Math.max(targetReveal, reveal) // reveal never goes backwards
      pumpReveal()
      pumpActive()
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(measure)
      }
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (revealTimer !== null) clearTimeout(revealTimer)
      if (activeTimer !== null) clearTimeout(activeTimer)
    }
  }, [items.length])

  return (
    <section
      id="experience"
      className="w-full rounded-none bg-transparent px-[16px] py-[40px] shadow-none"
    >
      <h2 className="mb-[28px] text-[clamp(24px,2.1vw,32px)] font-normal leading-none tracking-[-0.04em] !text-[#131313]">
        /Experience.
      </h2>

      {items.length === 0 ? (
        <div className="border-y border-[rgba(19,19,19,0.25)] py-10 text-[clamp(12px,0.85vw,16px)] !text-[#666666]">
          No experience entries added yet. Add roles from the admin dashboard.
        </div>
      ) : (
        <div className="w-full">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex
            const isRevealed = idx < revealedCount
            const [startDate, endDate] = splitPeriod(item.period)
            const textColor = isActive ? ACTIVE : INACTIVE

            return (
              <article
                key={item.id}
                ref={(el) => {
                  rowRefs.current[idx] = el
                }}
                data-index={idx}
                data-revealed={isRevealed ? 'true' : 'false'}
                className="w-full translate-y-5 rounded-none pb-[28px] opacity-0 shadow-none transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[revealed=true]:translate-y-0 data-[revealed=true]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none"
              >
                {/* Header Row */}
                <div className="relative grid grid-cols-1 items-center gap-y-1 border-b border-[rgba(19,19,19,0.14)] pb-[14px] text-[clamp(14px,1.06vw,20px)] uppercase leading-[20px] tracking-[-0.03em] min-[700px]:grid-cols-[309fr_925fr_616fr] min-[700px]:gap-y-0">
                  {/* Active line: thin 1px, slides in from the left */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[-1px] left-0 h-px w-full origin-left bg-[#0b0b0b] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    style={{ transform: isActive ? 'scaleX(1)' : 'scaleX(0)' }}
                  />

                  {/* Date cell (bold) */}
                  <div className="flex flex-wrap items-center gap-[28px] font-semibold tabular-nums">
                    <span className="transition-colors duration-300" style={{ color: textColor }}>
                      {startDate}
                    </span>
                    {endDate && (
                      <span className="transition-colors duration-300" style={{ color: textColor }}>
                        {endDate}
                      </span>
                    )}
                  </div>

                  {/* Title cell (bold) */}
                  <div className="relative flex items-center min-[700px]:pl-[26px]">
                    <span
                      aria-hidden="true"
                      className="hidden h-[25px] w-px shrink-0 bg-[rgba(19,19,19,0.28)] min-[700px]:absolute min-[700px]:left-0 min-[700px]:top-1/2 min-[700px]:block min-[700px]:-translate-y-1/2"
                    />
                    <h3
                      className="m-0 text-[inherit] font-semibold uppercase leading-[20px] tracking-[-0.03em] transition-colors duration-300"
                      style={{ color: textColor }}
                    >
                      {item.role}
                    </h3>
                  </div>

                  {/* Company cell (bold) */}
                  <div className="relative flex items-center min-[700px]:pl-[26px]">
                    <span
                      aria-hidden="true"
                      className="hidden h-[25px] w-px shrink-0 bg-[rgba(19,19,19,0.28)] min-[700px]:absolute min-[700px]:left-0 min-[700px]:top-1/2 min-[700px]:block min-[700px]:-translate-y-1/2"
                    />
                    <span
                      className="font-semibold transition-colors duration-300"
                      style={{ color: textColor }}
                    >
                      {item.company}
                    </span>
                  </div>
                </div>

                {/* Description Row */}
                <div className="grid grid-cols-1 pt-[10px] min-[700px]:grid-cols-[309fr_925fr_616fr]">
                  <div className="hidden min-[700px]:block" aria-hidden="true" />
                  <div className="relative pl-0 min-[700px]:pl-[26px]">
                    <span
                      aria-hidden="true"
                      className="hidden h-[20px] w-px bg-[rgba(19,19,19,0.28)] min-[700px]:absolute min-[700px]:left-0 min-[700px]:top-0 min-[700px]:block"
                    />
                    <p
                      className="m-0 text-[clamp(13px,0.9vw,16px)] font-normal leading-[1.3] tracking-[-0.02em] transition-colors duration-300"
                      style={{ color: textColor }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}