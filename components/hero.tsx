'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

export function Hero({ profile }: { profile: any }) {
  const [time, setTime] = useState('')
  const stageRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date()),
      )
    }
    updateClock()
    const timer = setInterval(updateClock, 1000)
    return () => clearInterval(timer)
  }, [])

  const portraitSrc =
    profile?.heroImage && profile.heroImage.trim() !== '' && profile.heroImage !== 'null'
      ? profile.heroImage
      : profile?.profileImage && profile.profileImage.trim() !== '' && profile.profileImage !== 'null'
        ? profile.profileImage
        : '/images/zidan-portrait.jpg'

  const name = profile?.name?.trim() ? profile.name : 'Zidan Sharma'
  const role = profile?.role?.trim() ? profile.role.split('/')[0].trim() : 'Visualizer'

  return (
    <section id="home" className="relative overflow-hidden bg-black text-white">
      <SiteNav brandName={name} />

      {/* ── Upper Visual Stage (Framer 82vh hero with entrance & scroll parallax) ── */}
      <div
        ref={stageRef}
        className="relative h-[82vh] min-h-[540px] w-full overflow-hidden bg-black"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.001, y: -140, scale: 1.35 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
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
            className="object-cover brightness-90"
            style={{ objectPosition: profile?.heroImagePosition || 'center center' }}
            unoptimized
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1280px] flex-col justify-end px-3 pb-6 pt-24 sm:px-5 md:pb-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: FRAMER_EASE }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            {/* Left: Name & Role */}
            <div className="max-w-xl">
              <h1
                className="text-[28px] font-normal uppercase leading-[100%] tracking-[0.05em] text-white sm:text-[36px] md:text-[48px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {name}
              </h1>
              <p
                className="mt-2.5 text-[16px] font-normal uppercase leading-[100%] tracking-[0.05em] text-white/85 md:text-[20px]"
                style={{ fontFamily: 'var(--font-text)' }}
              >
                {role}
              </p>
            </div>

            {/* Right: CTAs */}
            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-black transition-colors hover:bg-[#c9c9c9]"
              >
                View My Work
                <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
              </motion.a>
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-black/50 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-white backdrop-blur transition-colors hover:bg-white hover:text-black"
              >
                Let&apos;s Collaborate
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom Metadata Strip (Framer 1280px bar, #000000 bg, #ffffff & #9e9e9e text) ── */}
      <div className="border-t border-[#4a4a4a]/60 bg-black text-white">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: FRAMER_EASE }}
          className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-3 py-6 sm:grid-cols-3 sm:px-5"
        >
          {/* Location & Live Time */}
          <div className="flex gap-4 text-xs uppercase tracking-wider sm:text-sm">
            <span className="shrink-0 text-[#9e9e9e]">Location:</span>
            <div className="flex flex-col gap-1 font-normal text-white">
              <span>Dhaka, Bangladesh</span>
              <span
                className="tabular-nums text-white"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {time || '—'}
              </span>
            </div>
          </div>

          {/* Availability */}
          <div className="flex gap-4 text-xs uppercase tracking-wider sm:text-sm">
            <span className="shrink-0 text-[#9e9e9e]">Available:</span>
            <div className="flex flex-col gap-1 font-normal text-white">
              <span className="inline-flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-white" />
                </span>
                Standing By
              </span>
              <span className="text-[#9e9e9e]">[For Creative Projects]</span>
            </div>
          </div>

          {/* Expertise */}
          <div className="flex gap-4 text-xs uppercase tracking-wider sm:text-sm">
            <span className="shrink-0 text-[#9e9e9e]">Expertise:</span>
            <div className="flex flex-col gap-1 font-normal text-white">
              <span>Creative Visualization</span>
              <span className="text-[#9e9e9e]">&amp; Art Direction</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
