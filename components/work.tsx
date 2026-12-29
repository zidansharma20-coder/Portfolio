'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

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

const fallbackProjects: Project[] = [
  {
    slug: 'la-llave-agency',
    title: 'La Llave Agency',
    tagline: '',
    category: 'Web Design & Development',
    description: '',
    role: '',
    year: '',
    approach: '',
    image: '',
  },
  {
    slug: 'tercia-pay',
    title: 'Tercia Pay',
    tagline: '',
    category: 'Web Design & Development',
    description: '',
    role: '',
    year: '',
    approach: '',
    image: '',
  },
  {
    slug: 'web-studio',
    title: 'Web Studio',
    tagline: '',
    category: 'Web Design & Development',
    description: '',
    role: '',
    year: '',
    approach: '',
    image: '',
  },
  {
    slug: 'wave-coffee',
    title: 'Wave Coffee',
    tagline: '',
    category: 'Brand Identity & Packaging',
    description: '',
    role: '',
    year: '',
    approach: '',
    image: '',
  },
  {
    slug: 'matias-portfolio',
    title: 'Matias Portfolio',
    tagline: '',
    category: 'Web Design & Development',
    description: '',
    role: '',
    year: '',
    approach: '',
    image: '',
  },
  {
    slug: 'hub',
    title: 'Hub',
    tagline: '',
    category: 'Brand Identity & Packaging',
    description: '',
    role: '',
    year: '',
    approach: '',
    image: '',
  },
]

export function Work({ initialProjects = [] }: { initialProjects?: Project[] }) {
  const projects = initialProjects.length > 0 ? initialProjects : fallbackProjects
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="work"
      className="relative w-full overflow-hidden bg-transparent px-[32px] pt-[40px] pb-[clamp(48px,6vw,100px)] max-[700px]:px-[20px]"
    >
      <div className="relative">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: FRAMER_EASE }}
          className="relative z-[1]"
        >
          <p className="sec-label">/Works.</p>
          <h2 className="sec-headline mt-[22px] mb-[40px] max-[700px]:!text-[28px]">
            From concept to execution, here’s a look at<br className="desk-br" /> some of the work I’ve crafted.
          </h2>
        </motion.div>
      </div>

      <div className="relative z-[1] grid w-full grid-cols-2 gap-[16px] max-[700px]:grid-cols-1">
        {projects.map((project, idx) => {
          const categoryLabel =
            project.category?.trim() ||
            project.tags?.[0]?.trim() ||
            project.description?.trim() ||
            ''
          const hasImage =
            Boolean(project.image) &&
            project.image !== '/placeholder.svg'

          const rawLink = project.link?.trim()
          const href = rawLink
            ? rawLink.startsWith('http://') || rawLink.startsWith('https://')
              ? rawLink
              : `https://${rawLink}`
            : null

          const cardContent = (
            <>
              <div className="relative block aspect-[680.4/520] w-full overflow-hidden rounded-none bg-[#D4D4D4]">
                {hasImage && (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                    loading="lazy"
                    decoding="async"
                    className="block transform-gpu object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    unoptimized
                  />
                )}
              </div>

              <div className="mt-[5px] text-left">
                <h3 className="item-title max-[700px]:!text-[15px] max-[700px]:!leading-[20px]">
                  {project.title}
                </h3>
                {categoryLabel && (
                  <p className="item-body max-[700px]:!text-[15px] max-[700px]:!leading-[20px]">
                    {categoryLabel}
                  </p>
                )}
              </div>
            </>
          )

          return (
            <motion.div
              key={project.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 38 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.8,
                delay: (idx % 2) * 0.09,
                ease: FRAMER_EASE,
              }}
              className="will-change-transform"
            >
              {project.slug && /^[0-9a-fA-F]{24}$/.test(project.slug) ? (
                <Link
                  href={`/work/${project.slug}`}
                  className="group flex flex-col rounded-none border-0 shadow-none"
                >
                  {cardContent}
                </Link>
              ) : href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-none border-0 shadow-none"
                >
                  {cardContent}
                </a>
              ) : (
                <div className="group flex flex-col rounded-none border-0 shadow-none">
                  {cardContent}
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
