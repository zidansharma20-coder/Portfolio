'use client'

import Image from 'next/image'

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

  return (
    <section
      id="work"
      className="relative w-full overflow-hidden bg-transparent px-[32px] py-[40px] max-[700px]:px-[20px]"
    >
      <div className="relative">
        <div className="relative z-[1]">
          <p className="sec-label">/Works.</p>
          <h2 className="sec-headline mt-[22px] mb-[40px] max-[700px]:!text-[28px]">
            From concept to execution, here’s a look at<br className="desk-br" /> some of the work I’ve crafted.
          </h2>
        </div>
      </div>

      <div className="relative z-[1] mx-auto grid w-full max-w-[1377px] grid-cols-2 gap-[16px] max-[700px]:grid-cols-1">
        {projects.map((project) => {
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
                    className="block object-cover"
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

          return href ? (
            <a
              key={project.slug}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col rounded-none border-0 shadow-none"
            >
              {cardContent}
            </a>
          ) : (
            <div key={project.slug} className="flex flex-col rounded-none border-0 shadow-none">
              {cardContent}
            </div>
          )
        })}
      </div>
    </section>
  )
}
