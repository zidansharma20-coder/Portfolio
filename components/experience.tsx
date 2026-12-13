'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from '@/components/reveal'

export type ExperienceItem = {
  id: string
  period: string
  role: string
  company: string
  description: string
}

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

export function Experience({ items = [] }: { items?: ExperienceItem[] }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="experience"
      className="w-full px-3 py-16 sm:px-5 md:py-20"
    >
      <Reveal>
        <h2
          className="text-balance text-[32px] font-normal uppercase leading-[1.1em] tracking-[0.04em] text-white md:text-[40px]"
          style={{ fontFamily: 'var(--font-display-medium)' }}
        >
          Work Experience
        </h2>
      </Reveal>

      {items.length === 0 ? (
        <Reveal delay={100}>
          <div className="mt-8 border-y border-[#4a4a4a] py-10 text-sm text-[#9e9e9e]">
            No experience entries added yet. Add roles from the admin dashboard.
          </div>
        </Reveal>
      ) : (
        <div className="mt-8 border-b border-[#4a4a4a]">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.06,
                ease: FRAMER_EASE,
              }}
              className="group border-t border-[#4a4a4a] transition-colors hover:border-white"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="flex items-center py-2.5 pr-4 md:col-span-3 md:py-3.5">
                  <span
                    className="text-[12px] font-normal uppercase leading-[1.3em] tracking-wide tabular-nums text-[#9e9e9e] transition-colors group-hover:text-white md:text-[13px]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {item.period}
                  </span>
                </div>

                <div className="flex items-center py-1.5 md:col-span-5 md:border-l md:border-[#4a4a4a] md:px-5 md:py-3.5">
                  <h3 className="text-[13px] font-medium uppercase leading-[1.3em] tracking-wide text-[#9e9e9e] transition-colors group-hover:text-white">
                    {item.role}
                  </h3>
                </div>

                <div className="flex items-center pb-3 pt-1 md:col-span-4 md:border-l md:border-[#4a4a4a] md:py-3.5 md:pl-5">
                  <span className="text-[13px] font-normal uppercase leading-[1.3em] tracking-wide text-[#9e9e9e] transition-colors group-hover:text-white">
                    {item.company}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 border-t border-[#4a4a4a]/60 md:grid-cols-12">
                <div className="py-4 md:col-span-9 md:col-start-4 md:px-5 md:py-5">
                  <p className="text-xs leading-relaxed text-[#9e9e9e] transition-colors group-hover:text-white/90 md:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  )
}
