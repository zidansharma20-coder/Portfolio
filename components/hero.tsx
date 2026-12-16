'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { SiteNav } from '@/components/site-nav'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

const floatingBadges = [
  {
    label: 'Visual Storytelling',
    dotClass: 'bg-sky-400',
    positionClass: 'left-[10%] top-[44%] lg:left-[18%]',
    delay: 0.25,
  },
  {
    label: 'Art Direction',
    dotClass: 'bg-[#b6f42c]',
    positionClass: 'right-[10%] top-[46%] lg:right-[18%]',
    delay: 0.35,
  },
  {
    label: 'Brand Strategy',
    dotClass: 'bg-[#d9f99d]',
    positionClass: 'left-[7%] bottom-[26%] lg:left-[12%]',
    delay: 0.45,
  },
  {
    label: 'Campaign Design',
    dotClass: 'bg-fuchsia-400',
    positionClass: 'right-[7%] bottom-[24%] lg:right-[12%]',
    delay: 0.55,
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
  const role = profile?.role?.trim() ? profile.role.split('/')[0].trim() : 'Visualizer'
  const bio =
    profile?.bio?.trim() ||
    'Creating striking visuals, compositions and creative experiences that help brands, campaigns and ideas stand out.'

  return (
    <section id="home" className="relative overflow-hidden bg-[#060b04] text-white">
      <SiteNav brandName={name} />

      {/* ── Upper Visual Stage (Centered editorial hero matching reference header) ── */}
      <div
        ref={stageRef}
        className="relative h-[88vh] min-h-[600px] w-full overflow-hidden bg-[#060b04]"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.001, scale: 1.15 }}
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
            style={{ objectPosition: profile?.heroImagePosition || 'center 25%' }}
            unoptimized
          />
        </motion.div>

        {/* Signature lime-olive atmospheric glow + bottom fade matching reference SS */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 24% 62%, rgba(182, 244, 44, 0.32), transparent 68%), radial-gradient(ellipse 55% 45% at 75% 48%, rgba(163, 230, 53, 0.14), transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060b04]/55 via-transparent to-[#060b04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[#060b04] via-[#060b04]/85 to-transparent"
        />

        {/* Floating glass badges */}
        {floatingBadges.map((badge) => (
          <motion.div
            key={badge.label}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: badge.delay, ease: FRAMER_EASE }}
            className={`pointer-events-none absolute z-10 hidden items-center gap-2 rounded-full border border-white/15 bg-[#12180e]/65 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur-md md:inline-flex ${badge.positionClass}`}
          >
            <span className={`size-2 rounded-full ${badge.dotClass}`} />
            <span>{badge.label}</span>
          </motion.div>
        ))}

        {/* Centered Headline, Subtitle & Dual Pill Buttons */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-end px-4 pb-16 pt-28 text-center sm:px-6 md:pb-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: FRAMER_EASE }}
            className="flex max-w-2xl flex-col items-center"
          >
            <h1 className="text-balance text-4xl font-normal leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl md:text-[52px]">
              {name}
            </h1>
            <p className="mt-4 max-w-md text-pretty text-[13px] font-normal leading-[1.55] text-white/80 sm:text-[14px]">
              {bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#work"
                className="inline-flex items-center rounded-full border border-white/20 bg-white/15 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-md transition-colors hover:bg-white/25"
              >
                View My Work
              </motion.a>
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center rounded-full bg-[#b6f42c] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-black transition-colors hover:bg-[#c8fa52]"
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
