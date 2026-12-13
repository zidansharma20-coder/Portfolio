'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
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
      className="w-full px-3 py-16 sm:px-5 md:py-24"
    >
      <Reveal>
        <div className="flex items-baseline justify-between gap-4">
          <h2
            className="text-balance text-[32px] font-normal uppercase leading-[1.1em] tracking-[0.04em] text-white md:text-[40px]"
            style={{ fontFamily: 'var(--font-display-medium)' }}
          >
            Selected Works
          </h2>
          <span
            className="text-[32px] font-normal tabular-nums leading-[1.1em] tracking-[0.04em] text-white md:text-[40px]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {String(initialProjects.length).padStart(2, '0')}
          </span>
        </div>
      </Reveal>

      {initialProjects.length === 0 ? (
        <Reveal delay={100}>
          <div className="mt-8 border-y border-[#4a4a4a] py-16 text-center text-[#9e9e9e]">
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
                {/* Top metadata bar matching Framer .framer-1v9gkqf */}
                <div className="flex h-10 items-end justify-between gap-3 border-t border-r border-[#9e9e9e]/60 px-4 pb-1.5 transition-colors group-hover:border-white">
                  {tagsLabel ? (
                    <span className="truncate text-xs font-normal uppercase tracking-wide text-white">
                      {tagsLabel}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span
                    className="shrink-0 text-xs font-normal tabular-nums text-[#9e9e9e] transition-colors group-hover:text-white"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {project.year}
                  </span>
                </div>

                {/* Square artwork frame */}
                <div className="pt-2">
                  <div className="relative aspect-square w-full overflow-hidden bg-[#0a0a0a]">
                    <Image
                      src={project.image || '/placeholder.svg'}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      unoptimized
                    />
                  </div>
                </div>

                {/* Bottom title & subtitle */}
                <div className="pt-3 pl-4 pr-2">
                  <h3 className="line-clamp-1 text-sm font-medium uppercase tracking-tight text-white transition-colors group-hover:text-[#c9c9c9] md:text-[15px]">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-[#9e9e9e] md:text-[13px]">
                    {subtitle}
                  </p>
                </div>
              </>
            )

            const cardClassName =
              'group flex flex-col bg-black pb-8 transition-[filter] duration-300 ease-out hover:invert'

            return (
              <motion.div
                key={project.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 4) * 0.08,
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
