'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const
const GRAY = '#787878'
const BLACK = '#131313'

const skills = [
  'Branding',
  'Visual Design',
  'Typography',
  'Creative Concepting',
]

const move =
  'transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
const SLIDE = 'translateX(clamp(12px,1.6vw,32px))'

export function Skills() {
  const [active, setActive] = useState<number | null>(null)
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="skills" className="relative w-full py-[clamp(48px,6vw,100px)]">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: FRAMER_EASE }}
        className="flex flex-col gap-4"
      >
        <h2 className="sec-label m-0" style={{ color: BLACK }}>
          /Skills.
        </h2>
        <p className="sec-headline m-0" style={{ color: BLACK }}>
          Skills &amp; direction
        </p>
      </motion.div>

      <div className="relative mt-[clamp(32px,4vw,64px)]">
        {/* Scroll-drawn top hairline */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: FRAMER_EASE }}
          className="h-px w-full origin-left bg-[#1313138c]"
        />

        <ul
          className="m-0 list-none p-0"
          onMouseLeave={() => setActive(null)}
        >
          {skills.map((skill, i) => {
            const isActive = active === i
            const style = {
              color: isActive ? BLACK : GRAY,
              transform: isActive ? SLIDE : 'translateX(0)',
            }

            return (
              <motion.li
                key={skill}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(isActive ? null : i)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.72,
                  delay: i * 0.08,
                  ease: FRAMER_EASE,
                }}
                className="relative flex cursor-pointer items-center justify-between py-[clamp(20px,3.2vw,56px)] outline-none"
              >
                <span
                  className={`block text-[clamp(36px,4.6vw,88px)] font-normal leading-[1] tracking-[-0.05em] ${move}`}
                  style={style}
                >
                  {skill}
                </span>

                <span
                  className={`block pr-[clamp(4px,1vw,20px)] text-[clamp(11px,0.8vw,14px)] font-medium tracking-[-0.02em] ${move}`}
                  style={style}
                >
                  ({i + 1})
                </span>

                {/* Scroll-drawn bottom hairline */}
                <motion.div
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.85,
                    delay: i * 0.08 + 0.05,
                    ease: FRAMER_EASE,
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#1313138c]"
                />
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
