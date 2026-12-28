'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Reveal } from '@/components/reveal'

// size = % of image width, duration = seconds per turn
const ORBITS = [
  { size: 36, opacity: 0.32, duration: 28, start: 20, dir: 1 },
  { size: 44, opacity: 0.25, duration: 40, start: 150, dir: -1 },
  { size: 52, opacity: 0.19, duration: 54, start: 260, dir: 1 },
  { size: 60, opacity: 0.14, duration: 70, start: 75, dir: -1 },
  { size: 67, opacity: 0.1, duration: 85, start: 200, dir: 1 },
  { size: 74, opacity: 0.06, duration: 100, start: 320, dir: -1 },
]
// softens the rings near the heading and the next section
const FADE = 'linear-gradient(to bottom, transparent 0%, black 15%, black 72%, transparent 90%)'

export function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.5,
  })

  const y = useTransform(smoothProgress, [0, 1], [110, 0])
  const scale = useTransform(smoothProgress, [0, 1], [0.92, 1])
  const rotate = useTransform(smoothProgress, [0, 1], [-2.5, 0])
  const opacity = useTransform(smoothProgress, [0, 0.35], [0.7, 1])

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full overflow-hidden bg-transparent px-[32px] pt-[40px] pb-0 max-[700px]:px-[20px]"
    >
      <Reveal className="relative z-[2]">
        <p className="sec-label">/Process.</p>
        <h2 className="sec-headline mt-[22px] mb-0 max-[700px]:!text-[28px]">
          Creative process
        </h2>
      </Reveal>

      <div className="relative z-[1] mx-auto flex w-full max-w-[1320px] justify-center">
        <div className="w-full mt-[24px] -mb-[14%] md:-mt-[2%] md:translate-x-[10%]">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y, scale, rotate, opacity, transformOrigin: 'bottom center' }
            }
            className="relative w-full will-change-transform"
          >
            {/* Orbits: behind the laptop, moving with it */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ maskImage: FADE, WebkitMaskImage: FADE, contain: 'layout style paint' }}
            >
              {ORBITS.map((o) => (
                <div
                  key={o.size}
                  className="absolute left-[37%] top-[37%] aspect-square -translate-x-1/2 -translate-y-1/2"
                  style={{ width: `${o.size}%` }}
                >
                  <motion.div
                    className="relative h-full w-full rounded-full border will-change-transform"
                    style={{ borderColor: `rgba(20, 20, 20, ${o.opacity})` }}
                    initial={{ rotate: o.start }}
                    animate={prefersReducedMotion ? undefined : { rotate: o.start + 360 * o.dir }}
                    transition={{ duration: o.duration, ease: 'linear', repeat: Infinity }}
                  >
                    <span
                      className="absolute left-1/2 top-0 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f08038]"
                      style={{ opacity: Math.min(1, o.opacity * 3.5) }}
                    />
                  </motion.div>
                </div>
              ))}
            </div>

            <Image
              src="/images/process-laptop.webp"
              alt="Laptop held by two hands showing four steps: research and insights, concept development, visual design, prototyping and testing"
              width={1304}
              height={1024}
              sizes="(max-width: 1320px) 100vw, 1320px"
              loading="lazy"
              decoding="async"
              className="relative block h-auto w-full select-none translate-x-[4%]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}