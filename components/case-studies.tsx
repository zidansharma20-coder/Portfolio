'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

export type CaseStudyItem = {
  id: string
  slug?: string
  brand: string
  title: string
  year: string
  metric: string
  metricLabel: string
  image: string
  mark: 'monet' | 'orbital'
  link?: string
}

const defaultCaseStudies: CaseStudyItem[] = [
  {
    id: 'monet-glow',
    slug: 'monet-glow',
    brand: 'Monet',
    title: 'Monet Glow',
    year: '/2025',
    metric: '45%',
    metricLabel: 'Revenue lift in 4 months',
    image: '/images/case-study-monet.webp',
    mark: 'monet',
  },
  {
    id: 'orbital-labs',
    slug: 'orbital-labs',
    brand: 'Orbital',
    title: 'Orbital Labs',
    year: '/2024',
    metric: '50%',
    metricLabel: 'More qualified leads',
    image: '/images/case-study-orbital.webp',
    mark: 'orbital',
  },
]

function BrandMark({ mark }: { mark: CaseStudyItem['mark'] }) {
  if (mark === 'monet') {
    return (
      <svg
        viewBox="0 0 28 28"
        width="26"
        height="26"
        aria-hidden="true"
        className="shrink-0"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <ellipse
            key={i}
            cx="14"
            cy="6.2"
            rx="2.3"
            ry="5.2"
            fill="#FFFFFF"
            transform={`rotate(${i * 45} 14 14)`}
          />
        ))}
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 36 24"
      width="32"
      height="22"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="9" cy="12" r="8" fill="#FFFFFF" />
      <path d="M21 4a8 8 0 1 0 0 16V4Z" fill="#FFFFFF" />
      <path d="M32 4a8 8 0 1 0 0 16V4Z" fill="#FFFFFF" />
    </svg>
  )
}

export function CaseStudies({ items = [] }: { items?: CaseStudyItem[] }) {
  const prefersReducedMotion = useReducedMotion()
  const list = items.length > 0 ? items : defaultCaseStudies

  return (
    <section
      id="case-studies"
      className="relative w-full overflow-hidden bg-transparent py-[40px]"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: FRAMER_EASE }}
        className="relative z-[1]"
      >
        <p className="sec-label">/Case Studies.</p>
        <h2 className="sec-headline mt-[22px] mb-[40px] max-[700px]:!text-[28px]">
          Where bold ideas turn into real growth.
        </h2>
      </motion.div>

      <div className="relative z-[1] flex w-full flex-col gap-[12px]">
        {list.map((item, idx) => {
          const detailHref = `/case-studies/${item.slug || item.id}`

          const cardInner = (
            <>
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="100vw"
                loading="lazy"
                decoding="async"
                className="object-cover object-center transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                unoptimized
              />

              {/* Subtle dark gradient for crisp text contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/10"
              />

              <div className="relative z-10 flex h-full w-full items-end justify-between gap-4 px-5 py-5 sm:px-7 sm:py-6 md:px-8 md:py-7">
                {/* Left: Brand mark + name, title + year */}
                <div className="flex flex-col gap-2 font-sans">
                  <div className="flex items-center gap-2.5">
                    <BrandMark mark={item.mark} />
                    <span className="text-[clamp(20px,1.9vw,28px)] font-medium leading-none tracking-[-0.04em] !text-[#FFFFFF]">
                      {item.brand}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="m-0 text-[clamp(14px,1.25vw,19px)] font-medium leading-none tracking-[-0.04em] !text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <span className="text-[clamp(11px,0.85vw,13px)] font-medium leading-none tracking-[-0.02em] !text-[#FFFFFF]">
                      {item.year}
                    </span>
                  </div>
                </div>

                {/* Right: Big white metric + description */}
                <div className="flex flex-col items-end text-right font-sans">
                  <span className="text-[clamp(38px,4vw,62px)] font-medium leading-[0.95] tracking-[-0.04em] tabular-nums !text-[#FFFFFF]">
                    {item.metric}
                  </span>
                  <span className="mt-1.5 text-[clamp(12px,1vw,15px)] font-medium leading-tight tracking-[-0.02em] !text-[#FFFFFF]">
                    {item.metricLabel}
                  </span>
                </div>
              </div>
            </>
          )

          return (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.08,
                ease: FRAMER_EASE,
              }}
              className="group relative h-[220px] w-full overflow-hidden bg-[#0E1E26] sm:h-[260px] md:h-[300px]"
            >
              <Link href={detailHref} className="block h-full w-full">
                {cardInner}
              </Link>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
