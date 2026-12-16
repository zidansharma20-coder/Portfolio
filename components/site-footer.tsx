'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FramerFlipLink } from '@/components/framer-flip-link'
import { Reveal } from '@/components/reveal'

export function SiteFooter({ profile }: { profile: any }) {
  const [time, setTime] = useState('')
  const prefersReducedMotion = useReducedMotion()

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

  const name = profile?.name?.trim() ? profile.name : 'Zidan Sharma'
  const email = profile?.email?.trim() ? profile.email : 'hello@zidansharma.com'

  const socials: { label: string; href: string }[] = []
  if (profile?.instagram) socials.push({ label: 'Instagram', href: profile.instagram })
  if (profile?.behance) socials.push({ label: 'Behance', href: profile.behance })
  if (profile?.linkedin) socials.push({ label: 'LinkedIn', href: profile.linkedin })
  if (profile?.dribbble) socials.push({ label: 'Dribbble', href: profile.dribbble })

  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#060b04] pt-16 pb-8 text-white md:pt-20"
    >
      <div className="flex w-full flex-col gap-16 px-4 sm:px-6 md:gap-20 md:px-8">
        {/* Top CTA Block */}
        <div className="flex flex-col items-start gap-2">
          <Reveal>
            <div className="mb-1 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#b6f42c]">
              <span className="size-1.5 rounded-full bg-[#b6f42c]" />
              <span>Have an Idea Worth Visualizing?</span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { opacity: 0.8 }}
              transition={{ duration: 0.2 }}
              href={`mailto:${email}`}
              className="inline-block break-all text-2xl font-normal leading-[1.15] tracking-[-0.02em] text-[#b6f42c] transition-opacity sm:text-3xl md:text-[38px]"
            >
              {email}
            </motion.a>
          </Reveal>

          {/* Giant Display Name Wordmark */}
          <Reveal delay={140} className="mt-4 w-full overflow-hidden">
            <h2 className="w-full text-[clamp(2.5rem,9.5vw,8rem)] font-medium uppercase leading-[0.9] tracking-[-0.03em] text-white">
              {name}
            </h2>
          </Reveal>
        </div>

        {/* Bottom 4-Column Metadata Row */}
        <div className="grid grid-cols-1 gap-8 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Social */}
          <div className="flex gap-4 text-[13px] leading-[1.4] tracking-[-0.01em] sm:text-[14px]">
            <span className="shrink-0 text-[#8d9984]">Social:</span>
            <div className="flex flex-col gap-1">
              {socials.length > 0 ? (
                socials.map((s) => (
                  <FramerFlipLink
                    key={s.label}
                    label={s.label}
                    href={s.href}
                    external
                    className="text-[13px] text-white md:text-[14px]"
                  />
                ))
              ) : (
                <span className="text-[#8d9984]">—</span>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="flex gap-4 text-[13px] leading-[1.4] tracking-[-0.01em] sm:text-[14px]">
            <span className="shrink-0 text-[#8d9984]">Location:</span>
            <div className="flex flex-col gap-1 text-white">
              <span>Dhaka, Bangladesh</span>
              <span className="tabular-nums text-white">{time || '—'}</span>
            </div>
          </div>

          {/* Contact */}
          <div className="flex gap-4 text-[13px] leading-[1.4] tracking-[-0.01em] sm:text-[14px]">
            <span className="shrink-0 text-[#8d9984]">Contact:</span>
            <div className="flex flex-col gap-1 text-white">
              <a
                href="tel:+8801305586553"
                className="tabular-nums transition-colors hover:text-[#b6f42c]"
              >
                +8801305586553
              </a>
            </div>
          </div>

          {/* Expertise */}
          <div className="flex gap-4 text-[13px] leading-[1.4] tracking-[-0.01em] sm:text-[14px]">
            <span className="shrink-0 text-[#8d9984]">Expertise:</span>
            <div className="flex flex-col gap-1 text-white">
              <span>Creative Visualization</span>
              <span>&amp; Art Direction</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/10 pt-6">
          <p className="text-xs tracking-[-0.01em] text-[#8d9984]">
            © 2026 {name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
