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
      className="w-full bg-[#060b04] px-4 py-16 text-white sm:px-6 md:px-8 md:py-20"
    >
      <Reveal>
        <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#b6f42c]">
          <span className="size-1.5 rounded-full bg-[#b6f42c]" />
          <span>Portfolio</span>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-balance text-2xl font-normal leading-[1.15] tracking-[-0.02em] text-[#b6f42c] sm:text-3xl md:text-[38px]">
            Selected works
          </h2>
          <span className="text-2xl font-normal tabular-nums tracking-[-0.02em] text-[#b6f42c] sm:text-3xl md:text-[38px]">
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
                <div className="flex h-10 items-end justify-between gap-3 border-t border-r border-white/15 px-4 pb-1.5 transition-colors group-hover:border-white">
                  {tagsLabel ? (
                    <span className="truncate text-[11px] font-medium uppercase tracking-[0.08em] text-white">
                      {tagsLabel}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="shrink-0 text-[11px] font-normal tabular-nums text-[#8d9984] transition-colors group-hover:text-white">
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
                      className="object-cover transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.04] group-hover:invert group-hover:contrast-110 group-hover:brightness-95"
                      unoptimized
                    />
                  </div>
                </div>

                <div className="pt-3 pl-4 pr-2">
                  <h3 className="line-clamp-1 text-[15px] font-medium tracking-[-0.01em] text-white transition-colors group-hover:text-[#c9c9c9]">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-[13px] font-normal text-[#8d9984]">
                    {subtitle}
                  </p>
                </div>
              </>
            )

            const cardClassName =
              'group flex flex-col bg-[#060b04] pb-8 transition-colors duration-300'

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
