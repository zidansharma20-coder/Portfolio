'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FramerFlipLink } from '@/components/framer-flip-link'
import { Reveal } from '@/components/reveal'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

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
      className="border-t border-[#4a4a4a]/60 bg-black pt-16 pb-8 text-white md:pt-20"
    >
      <div className="flex w-full flex-col gap-16 px-3 sm:px-5 md:gap-24">
        {/* Top CTA Block */}
        <div className="flex flex-col items-start gap-2">
          <Reveal>
            <p
              className="text-[13px] font-normal uppercase leading-[1.3em] tracking-[-0.01em] text-white sm:text-[14px]"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Have an Idea Worth Visualizing?
            </p>
          </Reveal>

          <Reveal delay={80}>
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { opacity: 0.75 }}
              transition={{ duration: 0.2 }}
              href={`mailto:${email}`}
              className="inline-block break-all text-2xl font-normal uppercase leading-[1.1em] tracking-[-0.01em] text-white transition-opacity sm:text-3xl md:text-[38px]"
              style={{ fontFamily: 'var(--font-display-medium)' }}
            >
              {email}
            </motion.a>
          </Reveal>

          {/* Giant Display Name Wordmark */}
          <Reveal delay={140} className="mt-4 w-full overflow-hidden">
            <h2
              className="w-full text-[clamp(2.5rem,10.2vw,8.5rem)] font-normal uppercase leading-[0.88] tracking-[-0.01em] text-white"
              style={{ fontFamily: 'var(--font-display-ultra)' }}
            >
              {name}
            </h2>
          </Reveal>
        </div>

        {/* Bottom 4-Column Metadata Row (Helium Haze style) */}
        <div className="grid grid-cols-1 gap-8 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Social */}
          <div className="flex gap-4 text-[13px] uppercase leading-[1.3em] tracking-[-0.01em] sm:text-[14px]">
            <span className="shrink-0 text-[#9e9e9e]">Social:</span>
            <div className="flex flex-col gap-1">
              {socials.length > 0 ? (
                socials.map((s) => (
                  <FramerFlipLink
                    key={s.label}
                    label={s.label}
                    href={s.href}
                    external
                    className="text-white"
                  />
                ))
              ) : (
                <span className="text-[#9e9e9e]">—</span>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="flex gap-4 text-[13px] uppercase leading-[1.3em] tracking-[-0.01em] sm:text-[14px]">
            <span className="shrink-0 text-[#9e9e9e]">Location:</span>
            <div className="flex flex-col gap-1 text-white">
              <span>Dhaka, Bangladesh</span>
              <span
                className="tabular-nums text-white"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {time || '—'}
              </span>
            </div>
          </div>

          {/* Contact */}
          <div className="flex gap-4 text-[13px] uppercase leading-[1.3em] tracking-[-0.01em] sm:text-[14px]">
            <span className="shrink-0 text-[#9e9e9e]">Contact:</span>
            <div className="flex flex-col gap-1 text-white">
              <a
                href="tel:+8801305586553"
                className="tabular-nums transition-opacity hover:opacity-75"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                +8801305586553
              </a>
            </div>
          </div>

          {/* Expertise */}
          <div className="flex gap-4 text-[13px] uppercase leading-[1.3em] tracking-[-0.01em] sm:text-[14px]">
            <span className="shrink-0 text-[#9e9e9e]">Expertise:</span>
            <div className="flex flex-col gap-1 text-white">
              <span>Creative Visualization</span>
              <span>&amp; Art Direction</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Quick Nav */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#4a4a4a]/40 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs uppercase tracking-[-0.01em] text-[#9e9e9e]">
            © 2026 {name}. All rights reserved.
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <FramerFlipLink label={link.label} href={link.href} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
