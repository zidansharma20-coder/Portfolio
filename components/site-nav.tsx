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

  const label = (brandName?.trim() || 'Zidan Sharma').toUpperCase()

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 bg-black/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-3 py-2.5 sm:px-5">
        <a
          href="#home"
          className="text-[14px] font-normal uppercase leading-[1.3em] tracking-[-0.01em] text-white md:text-[16px]"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          ©2026&nbsp;{label}
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {links.map((link) => (
            <FramerFlipLink
              key={link.href}
              label={link.label}
              href={link.href}
              isActive={active === link.href.slice(1)}
            />
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex size-8 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mx-3 mb-3 overflow-hidden rounded-xl border border-[#4a4a4a] bg-black/95 px-3 py-2 backdrop-blur-md lg:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'block rounded-lg px-3 py-2.5 text-[12px] uppercase tracking-[-0.01em] transition-colors',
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
