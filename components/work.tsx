'use client'

import Image from 'next/image'
import Link from 'next/link'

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

/* Slow, soft zoom: change duration-[1100ms] for speed, scale-[1.06] for how far */
const ZOOM =
  'block object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.06] group-focus-visible:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100'

export function Work({ initialProjects = [] }: { initialProjects?: Project[] }) {
  const isReal = initialProjects.length > 0
  const projects = isReal ? initialProjects : fallbackProjects

  return (
    <section
      id="works"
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

          const picture = hasImage ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
              className={ZOOM}
              unoptimized
            />
          ) : null

          return (
            <div key={project.slug} className="flex flex-col rounded-none border-0 shadow-none">
              {isReal ? (
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={project.title}
                  className="group relative block aspect-[680.4/520] w-full cursor-pointer overflow-hidden rounded-none bg-[#D4D4D4] outline-none"
                >
                  {picture}
                </Link>
              ) : (
                <div className="relative block aspect-[680.4/520] w-full overflow-hidden rounded-none bg-[#D4D4D4]">
                  {picture}
                </div>
              )}

              <div className="mt-[5px] text-left">
                <h3 className="item-title max-[700px]:!text-[15px] max-[700px]:!leading-[20px]">
                  {isReal ? (
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-opacity duration-300 hover:opacity-60"
                    >
                      {project.title}
                    </Link>
                  ) : (
                    project.title
                  )}
                </h3>
                {categoryLabel && (
                  <p className="item-body max-[700px]:!text-[15px] max-[700px]:!leading-[20px]">
                    {categoryLabel}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}