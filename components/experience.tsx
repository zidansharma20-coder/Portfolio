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
      className="w-full bg-transparent px-4 py-16 text-white sm:px-6 md:px-8 md:py-20"
    >
      <Reveal>
        <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#b6f42c]">
          <span className="size-1.5 rounded-full bg-[#b6f42c]" />
          <span>Career</span>
        </div>
        <h2 className="text-balance text-[22px] font-normal leading-[1.16] tracking-[-0.02em] text-[#b6f42c] sm:text-[28px] md:text-[34px]">
          Work experience
        </h2>
      </Reveal>

      {items.length === 0 ? (
        <Reveal delay={100}>
          <div className="mt-8 border-y border-white/10 py-10 text-sm text-[#8d9984]">
            No experience entries added yet. Add roles from the admin dashboard.
          </div>
        </Reveal>
      ) : (
        <div className="mt-8 border-b border-white/10">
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
              className="group border-t border-white/10 transition-colors hover:border-white"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="flex items-center py-2.5 pr-4 md:col-span-3 md:py-3.5">
                  <span className="text-xs font-normal tracking-wide tabular-nums text-[#8d9984] transition-colors group-hover:text-white md:text-[13px]">
                    {item.period}
                  </span>
                </div>

                <div className="flex items-center py-1.5 md:col-span-5 md:border-l md:border-white/10 md:px-5 md:py-3.5">
                  <h3 className="text-[13px] font-medium tracking-tight text-[#8d9984] transition-colors group-hover:text-white md:text-[14px]">
                    {item.role}
                  </h3>
                </div>

                <div className="flex items-center pb-3 pt-1 md:col-span-4 md:border-l md:border-white/10 md:py-3.5 md:pl-5">
                  <span className="text-[13px] font-normal tracking-tight text-[#8d9984] transition-colors group-hover:text-white">
                    {item.company}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 border-t border-white/10 md:grid-cols-12">
                <div className="py-4 md:col-span-9 md:col-start-4 md:px-5 md:py-5">
                  <p className="text-[13px] font-normal leading-[1.55] text-[#8d9984] transition-colors group-hover:text-white/90 sm:text-[14px]">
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
