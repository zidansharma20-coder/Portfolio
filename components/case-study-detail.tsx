'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

export type CaseStudyDetailData = {
  id: string
  slug: string | null
  brand: string
  title: string
  year: string
  metric: string
  metricLabel: string
  imageUrl: string
  mark: string
  link: string | null

  labelText: string | null
  subtitle: string | null
  aboutClientLabel: string | null
  clientName: string | null
  clientDescription: string | null

  clientLogoUrl: string | null
  clientLabel: string | null
  industryLabel: string | null
  industry: string | null
  yearLabel: string | null
  servicesLabel: string | null
  services: string[]

  heroBannerUrl: string | null
  galleryImageLeftUrl: string | null
  galleryImageRightUrl: string | null

  testimonialQuote: string | null
  testimonialAuthor: string | null
  testimonialRole: string | null

  challengesHeading: string | null
  challengesParagraphs: string[]

  detailStats: { value: string; label: string }[]

  solutionHeading: string | null
  solutionParagraphs: string[]

  resultsHeading: string | null
  resultsIntro: string | null
  resultsBullets: string[]

  showHeader: boolean | null
  showInfoBar: boolean | null
  showHeroImage: boolean | null
  showGallery: boolean | null
  showTestimonial: boolean | null
  showChallenges: boolean | null
  showStats: boolean | null
  showSolution: boolean | null
  showResults: boolean | null
}

function DefaultBrandMark({ mark }: { mark: string }) {
  if (mark === 'orbital') {
    return (
      <svg viewBox="0 0 36 24" width="30" height="20" aria-hidden="true" className="shrink-0">
        <circle cx="9" cy="12" r="8" fill="#FFFFFF" />
        <path d="M21 4a8 8 0 1 0 0 16V4Z" fill="#FFFFFF" />
        <path d="M32 4a8 8 0 1 0 0 16V4Z" fill="#FFFFFF" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true" className="shrink-0">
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

export function CaseStudyDetail({ data }: { data: CaseStudyDetailData }) {
  const prefersReducedMotion = useReducedMotion()

  const heroImage = data.heroBannerUrl?.trim() || data.imageUrl?.trim() || ''
  const hasGallery = Boolean(
    data.galleryImageLeftUrl?.trim() || data.galleryImageRightUrl?.trim(),
  )
  const hasTestimonial = Boolean(
    data.testimonialQuote?.trim() ||
      data.testimonialAuthor?.trim() ||
      data.testimonialRole?.trim(),
  )
  const challengesParagraphs = (data.challengesParagraphs || []).filter((p) => p.trim())
  const solutionParagraphs = (data.solutionParagraphs || []).filter((p) => p.trim())
  const resultsBullets = (data.resultsBullets || []).filter((b) => b.trim())
  const services = (data.services || []).filter((s) => s.trim())
  const detailStats = (data.detailStats || []).filter((s) => s.value?.trim() || s.label?.trim())

  const showHeader = (data.showHeader ?? true) && Boolean(data.title?.trim())
  const showInfoBar =
    (data.showInfoBar ?? true) &&
    Boolean(data.brand?.trim() || data.industry?.trim() || data.year?.trim() || services.length)
  const showHeroImage = (data.showHeroImage ?? true) && Boolean(heroImage)
  const showGallery = (data.showGallery ?? true) && hasGallery
  const showTestimonial = (data.showTestimonial ?? true) && hasTestimonial
  const showChallenges = (data.showChallenges ?? true) && challengesParagraphs.length > 0
  const showStats = (data.showStats ?? true) && detailStats.length > 0
  const showSolution = (data.showSolution ?? true) && solutionParagraphs.length > 0
  const showResults =
    (data.showResults ?? true) &&
    Boolean(data.resultsIntro?.trim() || resultsBullets.length > 0)

  const motionProps = (delay = 0) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.75, delay, ease: FRAMER_EASE },
  })

  return (
    <main className="w-full bg-[var(--bg)] text-[var(--text)]">
      {/* Sticky/Top Navigation Bar */}
      <header className="page-edge flex items-center justify-between border-b border-[rgba(19,19,19,0.14)] py-5">
        <Link
          href="/#case-studies"
          className="group inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.02em] !text-[var(--text)] transition-opacity hover:opacity-65"
        >
          <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>All Case Studies</span>
        </Link>

        <Link
          href="/"
          className="text-[13px] font-medium tracking-[-0.02em] !text-[var(--muted)] transition-colors hover:!text-[var(--text)]"
        >
          Home
        </Link>
      </header>

      {/* Section 1: Label, Title & Subtitle (left) | About the Client (right) */}
      {showHeader && (
        <section className="w-full bg-transparent pt-[44px] pb-[36px] md:pt-[64px] md:pb-[48px]">
          <motion.div
            {...motionProps(0)}
            className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7">
              {data.labelText?.trim() && (
                <p className="mb-4 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em] !text-[var(--muted)]">
                  <span className="inline-block size-2 bg-[var(--dark)]" aria-hidden="true" />
                  <span>{data.labelText}</span>
                </p>
              )}

              <h1 className="m-0 text-[clamp(34px,4.4vw,62px)] font-medium leading-[1.02] tracking-[-0.045em] !text-[var(--text)]">
                {data.title}
              </h1>

              {data.subtitle?.trim() && (
                <p className="mt-4 max-w-[620px] text-[clamp(14px,1.15vw,17px)] font-medium leading-[1.45] tracking-[-0.02em] !text-[var(--muted)]">
                  {data.subtitle}
                </p>
              )}
            </div>

            {(data.clientName?.trim() || data.clientDescription?.trim()) && (
              <div className="border-t border-[rgba(19,19,19,0.14)] pt-5 lg:col-span-5 lg:border-t-0 lg:pt-0">
                <div className="flex flex-wrap items-baseline gap-2 text-[12px] font-medium tracking-[-0.01em]">
                  <span className="!text-[var(--muted)]">
                    {data.aboutClientLabel?.trim() || 'About the Client'}
                  </span>
                  {data.clientName?.trim() && (
                    <>
                      <span className="!text-[var(--muted)]">|</span>
                      <span className="!text-[var(--text)]">{data.clientName}</span>
                    </>
                  )}
                </div>
                {data.clientDescription?.trim() && (
                  <p className="mt-2.5 text-[14px] font-medium leading-[1.5] tracking-[-0.01em] !text-[var(--muted)]">
                    {data.clientDescription}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </section>
      )}

      {/* Section 2: 4-Column Info Bar */}
      {showInfoBar && (
        <section className="w-full bg-transparent py-0">
          <motion.div
            {...motionProps(0.05)}
            className="grid grid-cols-1 border-y border-[rgba(19,19,19,0.16)] sm:grid-cols-2 lg:grid-cols-4"
          >
            {/* Col 1: Dark Client Logo & Name block */}
            <div className="flex min-h-[84px] items-center gap-3 bg-[var(--dark)] px-5 py-4 text-[var(--on-dark)]">
              <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.06em] !text-white/60">
                {data.clientLabel?.trim() || 'Client'}
              </span>
              <div className="flex min-w-0 items-center gap-2.5">
                {data.clientLogoUrl?.trim() ? (
                  <img
                    src={data.clientLogoUrl}
                    alt={data.brand}
                    className="h-6 w-auto max-w-[96px] object-contain brightness-0 invert"
                  />
                ) : (
                  <DefaultBrandMark mark={data.mark} />
                )}
                <span className="truncate text-[18px] font-medium tracking-[-0.03em] !text-[#FFFFFF]">
                  {data.brand}
                </span>
              </div>
            </div>

            {/* Col 2: Industry */}
            <div className="flex flex-col justify-center border-t border-[rgba(19,19,19,0.16)] px-5 py-4 sm:border-l sm:border-t-0">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] !text-[var(--muted)]">
                {data.industryLabel?.trim() || 'Industry'}
              </span>
              <span className="mt-1.5 text-[14px] font-medium tracking-[-0.02em] !text-[var(--text)]">
                {data.industry?.trim() || '—'}
              </span>
            </div>

            {/* Col 3: Year */}
            <div className="flex flex-col justify-center border-t border-[rgba(19,19,19,0.16)] px-5 py-4 lg:border-l lg:border-t-0">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] !text-[var(--muted)]">
                {data.yearLabel?.trim() || 'Year'}
              </span>
              <span className="mt-1.5 text-[14px] font-medium tracking-[-0.02em] tabular-nums !text-[var(--text)]">
                {data.year?.trim() || '—'}
              </span>
            </div>

            {/* Col 4: Services Tags */}
            <div className="flex flex-col justify-center border-t border-[rgba(19,19,19,0.16)] px-5 py-4 sm:border-l lg:border-t-0">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] !text-[var(--muted)]">
                {data.servicesLabel?.trim() || 'Services'}
              </span>
              {services.length > 0 ? (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {services.map((tag, i) => (
                    <span
                      key={`${tag}-${i}`}
                      className="inline-block border border-[rgba(19,19,19,0.16)] bg-white/50 px-2.5 py-1 text-[11px] font-medium tracking-[-0.01em] !text-[var(--text)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="mt-1.5 text-[14px] font-medium !text-[var(--text)]">—</span>
              )}
            </div>
          </motion.div>
        </section>
      )}

      {/* Section 3: Large Full-Width Image */}
      {showHeroImage && (
        <section className="w-full bg-transparent pt-[28px] pb-[14px] md:pt-[36px] md:pb-[16px]">
          <motion.div
            {...motionProps(0.06)}
            className="relative aspect-[16/9] w-full overflow-hidden bg-[#D4D4D4]"
          >
            <img
              src={heroImage}
              alt={data.title}
              loading="eager"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          </motion.div>
        </section>
      )}

      {/* Section 4: Two Images Side by Side */}
      {showGallery && (
        <section className="w-full bg-transparent pt-0 pb-[28px] md:pb-[36px]">
          <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-[16px]">
            {data.galleryImageLeftUrl?.trim() && (
              <motion.div
                {...motionProps(0.06)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#D4D4D4]"
              >
                <img
                  src={data.galleryImageLeftUrl}
                  alt={`${data.title} visual 1`}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover"
                />
              </motion.div>
            )}
            {data.galleryImageRightUrl?.trim() && (
              <motion.div
                {...motionProps(0.12)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#D4D4D4]"
              >
                <img
                  src={data.galleryImageRightUrl}
                  alt={`${data.title} visual 2`}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover"
                />
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* Section 5: Highlighted Testimonial (monochrome brand palette) */}
      {showTestimonial && (
        <section className="w-full bg-transparent py-[14px] md:py-[20px]">
          <motion.div
            {...motionProps(0.06)}
            className="w-full bg-[var(--dark)] px-6 py-10 text-[var(--on-dark)] sm:px-10 md:px-14 md:py-14"
          >
            <div className="mx-auto max-w-[820px]">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="select-none text-[52px] font-medium leading-[0.8] !text-white/25"
                >
                  &ldquo;
                </span>
                <div>
                  {data.testimonialQuote?.trim() && (
                    <blockquote className="m-0 text-[clamp(20px,2.2vw,30px)] font-medium leading-[1.28] tracking-[-0.03em] !text-[#FFFFFF]">
                      {data.testimonialQuote}
                    </blockquote>
                  )}

                  {(data.testimonialAuthor?.trim() || data.testimonialRole?.trim()) && (
                    <p className="mt-5 text-[13px] font-medium tracking-[-0.01em] !text-white/70">
                      {data.testimonialAuthor?.trim()}
                      {data.testimonialAuthor?.trim() && data.testimonialRole?.trim() ? ', ' : ''}
                      {data.testimonialRole?.trim()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Section 6: The Challenges */}
      {showChallenges && (
        <section className="w-full bg-transparent py-[44px] md:py-[64px]">
          <motion.div {...motionProps(0.05)} className="mx-auto max-w-[780px]">
            <h2 className="sec-label m-0 mb-6">
              {data.challengesHeading?.trim() || 'The Challenges'}
            </h2>
            <div className="space-y-5">
              {challengesParagraphs.map((para, i) => (
                <p
                  key={i}
                  className="m-0 text-[clamp(15px,1.2vw,18px)] font-medium leading-[1.55] tracking-[-0.02em] !text-[var(--muted)]"
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Section 7: Three Stats Grid */}
      {showStats && (
        <section className="w-full bg-transparent py-0">
          <motion.div
            {...motionProps(0.06)}
            className={`grid grid-cols-1 border-y border-[rgba(19,19,19,0.16)] ${
              detailStats.length >= 3
                ? 'sm:grid-cols-3'
                : detailStats.length === 2
                  ? 'sm:grid-cols-2'
                  : 'sm:grid-cols-1'
            }`}
          >
            {detailStats.map((stat, idx) => (
              <div
                key={`${stat.value}-${idx}`}
                className={`flex flex-col justify-center px-6 py-10 md:px-10 md:py-12 ${
                  idx > 0
                    ? 'border-t border-[rgba(19,19,19,0.16)] sm:border-l sm:border-t-0'
                    : ''
                }`}
              >
                <span className="text-[clamp(42px,4.5vw,68px)] font-medium leading-none tracking-[-0.045em] tabular-nums !text-[var(--text)]">
                  {stat.value}
                </span>
                <span className="mt-3 text-[13px] font-medium tracking-[-0.01em] !text-[var(--muted)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </section>
      )}

      {/* Section 8: Solution Approach */}
      {showSolution && (
        <section className="w-full bg-transparent py-[44px] md:py-[64px]">
          <motion.div {...motionProps(0.05)} className="mx-auto max-w-[780px]">
            <h2 className="sec-label m-0 mb-6">
              {data.solutionHeading?.trim() || 'Solution Approach'}
            </h2>
            <div className="space-y-5">
              {solutionParagraphs.map((para, i) => (
                <p
                  key={i}
                  className="m-0 text-[clamp(15px,1.2vw,18px)] font-medium leading-[1.55] tracking-[-0.02em] !text-[var(--muted)]"
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Section 9: Results & Outlook (Dark Block) */}
      {showResults && (
        <section className="w-full bg-transparent pt-[8px] pb-[56px] md:pb-[76px]">
          <motion.div
            {...motionProps(0.06)}
            className="w-full bg-[var(--dark)] px-6 py-10 text-[var(--on-dark)] sm:px-10 md:px-14 md:py-14"
          >
            <div className="mx-auto max-w-[780px]">
              <h2 className="m-0 text-[clamp(22px,2vw,30px)] font-medium leading-tight tracking-[-0.04em] !text-[#FFFFFF]">
                {data.resultsHeading?.trim() || 'Results & Outlook'}
              </h2>

              {data.resultsIntro?.trim() && (
                <p className="mt-4 text-[clamp(14px,1.15vw,17px)] font-medium leading-[1.5] tracking-[-0.01em] !text-white/85">
                  {data.resultsIntro}
                </p>
              )}

              {resultsBullets.length > 0 && (
                <ul className="mt-6 space-y-3 pl-5 text-[clamp(14px,1.1vw,16px)] font-medium leading-[1.55] tracking-[-0.01em] !text-white/80">
                  {resultsBullets.map((bullet, idx) => (
                    <li key={idx} className="list-disc !text-white/80">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </section>
      )}

      {/* Bottom Back Link */}
      <section className="w-full bg-transparent pb-[56px]">
        <div className="border-t border-[rgba(19,19,19,0.14)] pt-8">
          <Link
            href="/#case-studies"
            className="inline-flex h-[48px] items-center gap-2.5 bg-[var(--dark)] px-6 text-[14px] font-medium tracking-[-0.02em] !text-[#FFFFFF] transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="size-4" />
            <span>Back to all case studies</span>
          </Link>
        </div>
      </section>
    </main>
  )
}
