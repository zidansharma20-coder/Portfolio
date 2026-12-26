'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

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

export function Experience({ items = [] }: { items?: ExperienceItem[] }) {
  const [activeIndex, setActiveIndex] = useState(-1)
  const [canHover, setCanHover] = useState(true)
  const rowRefs = useRef<(HTMLElement | null)[]>([])
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover)')
    setCanHover(hoverQuery.matches)

    if (items.length === 0) return

    let raf = 0

    const updateActiveByScroll = () => {
      raf = 0
      const focusY = window.innerHeight * 0.5
      let closestIdx = -1
      let minDist = Infinity

      rowRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        // Do not highlight any row until it reaches the 50% screen threshold
        if (idx === 0 && rect.top > focusY) return
        if (rect.top > focusY && closestIdx === -1) return
        const center = rect.top + rect.height / 2
        const dist = Math.abs(center - focusY)
        if (dist < minDist) {
          minDist = dist
          closestIdx = idx
        }
      })

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateActiveByScroll)
    }

    updateActiveByScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [items.length])

  return (
    <section
      id="experience"
      className="w-full rounded-none bg-transparent px-[16px] py-[40px] shadow-none"
    >
      <motion.h2
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: FRAMER_EASE }}
        className="mb-[32px] text-[clamp(24px,2.1vw,32px)] font-normal leading-none tracking-[-0.04em] !text-[#131313]"
      >
        /Experience.
      </motion.h2>

      {items.length === 0 ? (
        <div className="border-y border-[rgba(19,19,19,0.2)] py-10 text-[clamp(12px,0.85vw,16px)] !text-[rgba(19,19,19,0.4)]">
          No experience entries added yet. Add roles from the admin dashboard.
        </div>
      ) : (
        <div className="w-full">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex
            const [startDate, endDate] = splitPeriod(item.period)
            const textColor = isActive ? '#131313' : 'rgba(19, 19, 19, 0.28)'
            const lineColor = isActive ? '#131313' : 'rgba(19, 19, 19, 0.14)'
            const tickColor = isActive ? '#131313' : 'rgba(19, 19, 19, 0.18)'

            return (
              <motion.article
                key={item.id}
                ref={(el) => {
                  rowRefs.current[idx] = el
                }}
                data-index={idx}
                onMouseEnter={() => {
                  if (canHover) setActiveIndex(idx)
                }}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(idx * 0.07, 0.28),
                  ease: FRAMER_EASE,
                }}
                className="w-full rounded-none pb-[39px] shadow-none"
              >
                {/* Header Row with left-to-right animated bottom line */}
                <div className="relative pb-[18px]">
                  <div
                    className="grid grid-cols-1 items-center gap-y-1.5 text-[clamp(14px,1.06vw,20px)] uppercase leading-[20px] tracking-[-0.04em] transition-colors duration-[180ms] ease-out min-[700px]:grid-cols-[309fr_925fr_616fr] min-[700px]:gap-y-0"
                    style={{ color: textColor }}
                  >
                    {/* Date cell */}
                    <div className="flex flex-wrap items-center gap-[28px] tabular-nums">
                      <span
                        className="transition-colors duration-[180ms] ease-out"
                        style={{ color: textColor }}
                      >
                        {startDate}
                      </span>
                      {endDate && (
                        <span
                          className="transition-colors duration-[180ms] ease-out"
                          style={{ color: textColor }}
                        >
                          {endDate}
                        </span>
                      )}
                    </div>

                    {/* Title cell */}
                    <div className="relative flex items-center min-[700px]:pl-[26px]">
                      <span
                        aria-hidden="true"
                        className="hidden h-[25px] w-px shrink-0 transition-colors duration-[180ms] ease-out min-[700px]:absolute min-[700px]:left-0 min-[700px]:top-1/2 min-[700px]:block min-[700px]:-translate-y-1/2"
                        style={{ backgroundColor: tickColor }}
                      />
                      <h3
                        className="m-0 text-[inherit] font-normal uppercase leading-[20px] tracking-[-0.04em] transition-colors duration-[180ms] ease-out"
                        style={{ color: textColor }}
                      >
                        {item.role}
                      </h3>
                    </div>

                    {/* Company cell */}
                    <div className="relative flex items-center min-[700px]:pl-[26px]">
                      <span
                        aria-hidden="true"
                        className="hidden h-[25px] w-px shrink-0 transition-colors duration-[180ms] ease-out min-[700px]:absolute min-[700px]:left-0 min-[700px]:top-1/2 min-[700px]:block min-[700px]:-translate-y-1/2"
                        style={{ backgroundColor: tickColor }}
                      />
                      <span
                        className="transition-colors duration-[180ms] ease-out"
                        style={{ color: textColor }}
                      >
                        {item.company}
                      </span>
                    </div>
                  </div>

                  {/* Scroll-drawn bottom hairline */}
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.85,
                      delay: Math.min(idx * 0.08, 0.32),
                      ease: FRAMER_EASE,
                    }}
                    className="absolute inset-x-0 bottom-0 h-px origin-left transition-[background-color,transform] duration-[180ms] ease-out"
                    style={{ backgroundColor: lineColor }}
                  />
                </div>

                {/* Description Row */}
                <div className="grid grid-cols-1 pt-[13px] min-[700px]:grid-cols-[309fr_925fr_616fr]">
                  <div className="hidden min-[700px]:block" aria-hidden="true" />
                  <div className="relative pl-0 min-[700px]:pl-[26px]">
                    <span
                      aria-hidden="true"
                      className="hidden h-[23px] w-px transition-colors duration-[180ms] ease-out min-[700px]:absolute min-[700px]:left-0 min-[700px]:top-0 min-[700px]:block"
                      style={{ backgroundColor: tickColor }}
                    />
                    <p
                      className="m-0 text-[clamp(12px,0.85vw,16px)] font-normal leading-[22.5px] tracking-[-0.04em] transition-colors duration-[180ms] ease-out"
                      style={{ color: textColor }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      )}
    </section>
  )
}
