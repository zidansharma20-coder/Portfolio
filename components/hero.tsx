'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SiteNav } from '@/components/site-nav'

export function Hero({ profile }: { profile: any }) {
  const [time, setTime] = useState('')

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
    <section id="home" className="relative overflow-hidden bg-black">
      <SiteNav />

      {/* ── Upper Visual Stage (Centered object-cover image, white text only) ── */}
      <div className="relative min-h-[560px] w-full overflow-hidden bg-black md:min-h-[640px]">
        <Image
          src={portraitSrc}
          alt={`Portrait of ${name}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: profile?.heroImagePosition || 'center center' }}
          unoptimized
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50"
        />

        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl flex-col justify-end px-4 pb-10 pt-28 md:min-h-[640px] md:px-8 md:pb-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            {/* Left: Name & Role */}
            <Reveal>
              <div className="max-w-lg">
                <h1 className="text-4xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-5xl md:text-6xl">
                  {name}
                </h1>
                <p className="mt-2 font-sans text-lg font-normal not-italic text-white/80 sm:text-xl">
                  {role}
                </p>
              </div>
            </Reveal>

            {/* Right: CTAs aligned center with Name & Role */}
            <Reveal delay={120}>
              <div className="flex flex-wrap items-center gap-3 md:justify-end">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-black transition-transform hover:scale-[1.03]"
                >
                  View My Work
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-black/40 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-white backdrop-blur transition-colors hover:bg-white hover:text-black"
                >
                  Let&apos;s Collaborate
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ── Bottom 3-Column Metadata Strip (Black bar, White text) ── */}
      <div className="border-t border-white/15 bg-black text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:grid-cols-3 md:px-8">
          {/* Location & Live Time */}
          <div className="flex gap-3 text-xs uppercase tracking-wider">
            <span className="shrink-0 text-white/60">Location:</span>
            <div className="flex flex-col gap-1 font-medium text-white">
              <span>Dhaka, Bangladesh</span>
              <span className="tabular-nums text-white/75">{time || '—'}</span>
            </div>
          </div>

          {/* Availability */}
          <div className="flex gap-3 text-xs uppercase tracking-wider">
            <span className="shrink-0 text-white/60">Available:</span>
            <div className="flex flex-col gap-1 font-medium text-white">
              <span className="inline-flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-white" />
                </span>
                Standing By
              </span>
              <span className="text-white/75">[For Creative Projects]</span>
            </div>
          </div>

          {/* Expertise */}
          <div className="flex gap-3 text-xs uppercase tracking-wider">
            <span className="shrink-0 text-white/60">Expertise:</span>
            <div className="flex flex-col gap-1 font-medium text-white">
              <span>Creative Visualization</span>
              <span className="text-white/75">&amp; Art Direction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
