'use client'

import { useState } from 'react'
import Image from 'next/image'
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

export function Work({ initialProjects = [] }: { initialProjects?: Project[] }) {
  const [filter, setFilter] = useState('All')

  const uniqueCategories = Array.from(new Set(initialProjects.map(p => p.category)))
  const categories = ['All', ...uniqueCategories]

  const visible =
    filter === 'All'
      ? initialProjects
      : initialProjects.filter(p => p.category === filter)

  return (
    <section id="work" className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
      <Reveal>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-3xl font-semibold uppercase tracking-tight text-foreground md:text-5xl">
            Selected Works
          </h2>
          <span className="text-3xl font-medium tabular-nums tracking-tight text-foreground md:text-5xl">
            {String(visible.length).padStart(2, '0')}
          </span>
        </div>
      </Reveal>

      {categories.length > 1 && (
        <Reveal delay={80}>
          <div
            className="mt-6 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={
                  filter === cat
                    ? 'rounded-full bg-primary px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary-foreground transition-colors'
                    : 'rounded-full bg-secondary px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground'
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal delay={140}>
        {visible.length === 0 ? (
          <div className="mt-6 border-y border-border py-20 text-center text-muted-foreground">
            No projects in this category.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((project, idx) => {
              const tagsLabel =
                project.tags && project.tags.length > 0
                  ? project.tags.join(', ')
                  : project.category
              const subtitle = project.description?.trim()
                ? project.description
                : project.category
              const colDivider = [
                idx % 2 === 0 ? 'sm:max-lg:border-r' : '',
                idx % 4 !== 3 ? 'lg:border-r' : '',
              ]
                .filter(Boolean)
                .join(' ')

              const rawLink = project.link?.trim()
              const href = rawLink
                ? rawLink.startsWith('http://') || rawLink.startsWith('https://')
                  ? rawLink
                  : `https://${rawLink}`
                : null

              const cardContent = (
                <>
                  {/* Top metadata bar */}
                  <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2.5">
                    <span className="truncate text-xs font-medium text-foreground">
                      {tagsLabel}
                    </span>
                    <span className="shrink-0 text-xs font-medium tabular-nums text-foreground">
                      {project.year}
                    </span>
                  </div>

                  {/* Square artwork frame */}
                  <div className="px-1 pt-1.5">
                    <div className="relative aspect-square w-full overflow-hidden bg-secondary">
                      <Image
                        src={project.image || '/placeholder.svg'}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        unoptimized
                      />
                    </div>
                  </div>

                  {/* Bottom title & subtitle */}
                  <div className="px-3 pt-3 pb-4">
                    <h3 className="line-clamp-1 text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent md:text-[15px]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground md:text-[13px]">
                      {subtitle}
                    </p>
                  </div>
                </>
              )

              const cardClassName = `group flex flex-col border-b border-border transition-colors hover:bg-secondary/40 ${colDivider}`

              return href ? (
                <a
                  key={project.slug}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClassName}
                >
                  {cardContent}
                </a>
              ) : (
                <div key={project.slug} className={cardClassName}>
                  {cardContent}
                </div>
              )
            })}
          </div>
        )}
      </Reveal>
    </section>
  )
}
