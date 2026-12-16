'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { FramerFlipLink } from '@/components/framer-flip-link'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export function SiteNav({ brandName }: { brandName?: string }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const label = brandName?.trim() || 'Zidan Sharma'

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-300',
        scrolled
          ? 'border-b border-white/10 bg-black/80 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/60 via-black/25 to-transparent',
      )}
    >
      <div className="relative flex w-full items-center justify-between px-4 py-4 sm:px-6 md:px-8">
        {/* Left: Brand Mark + Name */}
        <a href="#home" className="flex items-center gap-2.5 text-white">
          <span className="flex size-6 items-center justify-center rounded-full border border-white/30 bg-white/10 text-[10px] font-semibold uppercase tracking-tighter">
            {label
              .split(' ')
              .map((w) => w[0])
              .slice(0, 2)
              .join('')}
          </span>
          <span
            className="text-sm font-medium tracking-tight text-white"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {label}
          </span>
        </a>

        {/* Center: Uppercase Nav Links */}
        <nav
          className="hidden items-center gap-7 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2"
          aria-label="Main"
        >
          {links.map((link) => (
            <FramerFlipLink
              key={link.href}
              label={link.label}
              href={link.href}
              isActive={active === link.href.slice(1)}
              className="text-[11px] font-medium tracking-[0.14em] md:text-[11px]"
            />
          ))}
        </nav>

        {/* Right: White Pill CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-black transition-transform hover:scale-[1.03] hover:bg-[#e5e5e5] sm:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mb-3 overflow-hidden rounded-2xl border border-white/15 bg-black/95 px-3 py-2 backdrop-blur-md lg:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'block rounded-xl px-3 py-2.5 text-xs uppercase tracking-[0.12em] transition-colors',
                      active === link.href.slice(1)
                        ? 'bg-white font-medium text-black'
                        : 'text-[#9e9e9e] hover:text-white',
                    )}
                    style={{ fontFamily: 'var(--font-medium-pro)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
