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
  const [activeIndex, setActiveIndex] = useState(0)
  const [canHover, setCanHover] = useState(true)
  const rowRefs = useRef<(HTMLElement | null)[]>([])
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover)')
    setCanHover(hoverQuery.matches)

    if (hoverQuery.matches || items.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index)
            if (!Number.isNaN(idx)) setActiveIndex(idx)
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    rowRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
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
        <div className="border-y border-[rgba(19,19,19,0.35)] py-10 text-[clamp(12px,0.85vw,16px)] !text-[#787878]">
          No experience entries added yet. Add roles from the admin dashboard.
        </div>
      ) : (
        <div className="w-full">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex
            const [startDate, endDate] = splitPeriod(item.period)
            const textColor = isActive ? '#131313' : '#787878'
            const lineColor = isActive ? '#131313' : 'rgba(19,19,19,0.35)'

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
                    className="grid grid-cols-1 items-center gap-y-1.5 text-[clamp(14px,1.06vw,20px)] uppercase leading-[20px] tracking-[-0.04em] transition-[color] duration-200 min-[700px]:grid-cols-[309fr_925fr_616fr] min-[700px]:gap-y-0"
                    style={{ color: textColor }}
                  >
                    {/* Date cell */}
                    <div className="flex flex-wrap items-center gap-[28px] tabular-nums">
                      <span className="transition-colors duration-200" style={{ color: textColor }}>
                        {startDate}
                      </span>
                      {endDate && (
                        <span className="transition-colors duration-200" style={{ color: textColor }}>
                          {endDate}
                        </span>
                      )}
                    </div>

                    {/* Title cell */}
                    <div className="relative flex items-center min-[700px]:pl-[26px]">
                      <span
                        aria-hidden="true"
                        className="hidden h-[25px] w-px shrink-0 bg-[rgba(19,19,19,0.5)] min-[700px]:absolute min-[700px]:left-0 min-[700px]:top-1/2 min-[700px]:block min-[700px]:-translate-y-1/2"
                      />
                      <h3
                        className="m-0 text-[inherit] font-normal uppercase leading-[20px] tracking-[-0.04em] transition-colors duration-200"
                        style={{ color: textColor }}
                      >
                        {item.role}
                      </h3>
                    </div>

                    {/* Company cell */}
                    <div className="relative flex items-center min-[700px]:pl-[26px]">
                      <span
                        aria-hidden="true"
                        className="hidden h-[25px] w-px shrink-0 bg-[rgba(19,19,19,0.5)] min-[700px]:absolute min-[700px]:left-0 min-[700px]:top-1/2 min-[700px]:block min-[700px]:-translate-y-1/2"
                      />
                      <span
                        className="transition-colors duration-200"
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
                    className="absolute inset-x-0 bottom-0 h-px origin-left transition-[background-color] duration-200"
                    style={{ backgroundColor: lineColor }}
                  />
                </div>

                {/* Description Row */}
                <div className="grid grid-cols-1 pt-[13px] min-[700px]:grid-cols-[309fr_925fr_616fr]">
                  <div className="hidden min-[700px]:block" aria-hidden="true" />
                  <div className="relative pl-0 min-[700px]:pl-[26px]">
                    <span
                      aria-hidden="true"
                      className="hidden h-[23px] w-px bg-[rgba(19,19,19,0.5)] min-[700px]:absolute min-[700px]:left-0 min-[700px]:top-0 min-[700px]:block"
                    />
                    <p
                      className="m-0 text-[clamp(12px,0.85vw,16px)] font-normal leading-[22.5px] tracking-[-0.04em] transition-colors duration-200"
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
