'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export type Project = {
  slug: string
  title: string
  tagline: string
  category: string
  tags?: string[]
  description: string
  role: string
  year: string
  approach: string
  link?: string
  image: string
}

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

export function Work({ initialProjects = [] }: { initialProjects?: Project[] }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="work"
      className="w-full bg-transparent px-4 py-14 text-white sm:px-6 md:px-8 md:py-16"
    >
      <Reveal>
        <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#b6f42c]">
          <span className="size-1.5 rounded-full bg-[#b6f42c]" />
          <span>Portfolio</span>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-balance text-[22px] font-normal leading-[1.16] tracking-[-0.02em] text-[#b6f42c] sm:text-[28px] md:text-[34px]">
            Selected works
          </h2>
          <span className="text-[22px] font-normal tabular-nums tracking-[-0.02em] text-[#b6f42c] sm:text-[28px] md:text-[34px]">
            {String(initialProjects.length).padStart(2, '0')}
          </span>
        </div>
      </Reveal>

      {initialProjects.length === 0 ? (
        <Reveal delay={100}>
          <div className="mt-8 border-y border-white/10 py-16 text-center text-sm text-[#8d9984]">
            No projects added yet.
          </div>
        </Reveal>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-[2px] sm:grid-cols-2 lg:grid-cols-4">
          {initialProjects.map((project, idx) => {
            const tagsLabel =
              project.tags && project.tags.length > 0 ? project.tags.join(', ') : ''
            const subtitle = project.description?.trim()
              ? project.description
              : project.category

            const rawLink = project.link?.trim()
            const href = rawLink
              ? rawLink.startsWith('http://') || rawLink.startsWith('https://')
                ? rawLink
                : `https://${rawLink}`
              : null

            const cardContent = (
              <>
                <div className="flex h-10 items-end justify-between gap-3 border-t border-r border-white/15 px-4 pb-1.5">
                  {tagsLabel ? (
                    <span className="truncate text-[11px] font-medium uppercase tracking-[0.08em] text-white">
                      {tagsLabel}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="shrink-0 text-[11px] font-normal tabular-nums text-[#8d9984]">
                    {project.year}
                  </span>
                </div>

                <div className="pt-2">
                  <div className="relative aspect-square w-full overflow-hidden bg-[#0c1309]">
                    <Image
                      src={project.image || '/placeholder.svg'}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      unoptimized
                    />
                    {href && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-3 flex size-8 translate-y-1.5 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white opacity-0 backdrop-blur-md transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                      >
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-12" />
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-3 pl-4 pr-2">
                  <h3 className="line-clamp-1 text-[15px] font-medium tracking-[-0.01em] text-white transition-transform duration-300 ease-out group-hover:translate-x-1">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-[13px] font-normal text-[#8d9984] transition-transform duration-300 ease-out group-hover:translate-x-1">
                    {subtitle}
                  </p>
                </div>
              </>
            )

            const cardClassName = 'group flex flex-col bg-transparent pb-8'

            return (
              <motion.div
                key={project.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 4) * 0.07,
                  ease: FRAMER_EASE,
                }}
              >
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClassName}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <div className={cardClassName}>{cardContent}</div>
                )}
              </motion.div>
            )
          })}
        </div>
      )}
    </section>
  )
}
