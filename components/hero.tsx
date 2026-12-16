'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

const floatingBadges = [
  {
    label: 'Visual Storytelling',
    dotClass: 'bg-[#7dd3fc]',
    positionClass: 'left-[16%] top-[44%] lg:left-[21%]',
    delay: 0.22,
  },
  {
    label: 'Art Direction',
    dotClass: 'bg-[#b6f42c]',
    positionClass: 'right-[16%] top-[45%] lg:right-[21%]',
    delay: 0.3,
  },
  {
    label: 'Brand Strategy',
    dotClass: 'bg-[#ecfccb]',
    positionClass: 'left-[8%] bottom-[27%] lg:left-[13%]',
    delay: 0.38,
  },
  {
    label: 'Campaign Design',
    dotClass: 'bg-[#f472b6]',
    positionClass: 'right-[8%] bottom-[31%] lg:right-[13%]',
    delay: 0.46,
  },
  {
    label: 'Creative Direction',
    dotClass: 'bg-[#d8b4fe]',
    positionClass: 'right-[14%] bottom-[15%] lg:right-[19%]',
    delay: 0.54,
  },
]

export function Hero({ profile }: { profile: any }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  const portraitSrc =
    profile?.heroImage && profile.heroImage.trim() !== '' && profile.heroImage !== 'null'
      ? profile.heroImage
      : profile?.profileImage && profile.profileImage.trim() !== '' && profile.profileImage !== 'null'
        ? profile.profileImage
        : '/images/zidan-portrait.jpg'

  const name = profile?.name?.trim() ? profile.name : 'Zidan Sharma'
  const bio =
    profile?.bio?.trim() ||
    'Creating striking visuals, compositions and creative experiences that help brands, campaigns and ideas stand out.'

  return (
    <section id="home" className="relative overflow-hidden bg-transparent text-white">
      <SiteNav brandName={name} />

      {/* ── Upper Visual Stage (Exact proportion & atmosphere of reference header) ── */}
      <div
        ref={stageRef}
        className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-transparent"
      >
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, black 64%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, black 64%, transparent 100%)',
          }}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.15, ease: FRAMER_EASE }}
            style={prefersReducedMotion ? undefined : { y: imageY }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={portraitSrc}
              alt={`Portrait of ${name}`}
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-95"
              style={{ objectPosition: profile?.heroImagePosition || 'center 22%' }}
              unoptimized
            />
          </motion.div>

          {/* Diagonal lime-olive atmospheric sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 52% at 22% 58%, rgba(176, 224, 72, 0.36), transparent 65%), radial-gradient(ellipse 50% 42% at 78% 48%, rgba(163, 230, 53, 0.14), transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent"
          />
        </div>

        {/* Floating frosted-glass pills with colored sparkle badges */}
        {floatingBadges.map((badge) => (
          <motion.div
            key={badge.label}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: badge.delay, ease: FRAMER_EASE }}
            className={`pointer-events-none absolute z-10 hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1 pl-1 pr-3 text-[10.5px] font-normal tracking-wide text-white/90 backdrop-blur-md md:inline-flex ${badge.positionClass}`}
          >
            <span
              className={`flex size-5 items-center justify-center rounded-full text-black ${badge.dotClass}`}
            >
              <Sparkles className="size-2.5 fill-current" />
            </span>
            <span>{badge.label}</span>
          </motion.div>
        ))}

        {/* Centered Headline, Subtitle & Dual Pill Buttons */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-end px-4 pb-16 pt-28 text-center sm:px-6 md:pb-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: FRAMER_EASE }}
            className="flex max-w-3xl flex-col items-center"
          >
            <h1 className="text-[32px] font-normal leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] md:text-[48px]">
              <span className="block">Clear insights. Real strategy.</span>
              <span className="block">Sustainable growth.</span>
            </h1>
            <p className="mt-3.5 max-w-md text-pretty text-[11px] font-normal leading-[1.55] text-white/75 sm:text-[12px]">
              {bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#work"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/15 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:bg-white/25"
              >
                View My Work
              </motion.a>
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center rounded-full bg-[#b6f42c] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-[#c8fa52]"
              >
                Let&apos;s Collaborate
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
