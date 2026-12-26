'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const
const W = { color: '#fff' }

export function SiteFooter({ profile }: { profile: any }) {
  const [time, setTime] = useState('')
  const wrapRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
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
  const email = profile?.email?.trim() ? profile.email : 'zidansharma20@gmail.com'
  const phone = profile?.phone?.trim() ? profile.phone : '+8801305586553'

  useLayoutEffect(() => {
    const wrap = wrapRef.current
    const text = nameRef.current
    if (!wrap || !text) return

    const fit = () => {
      const available = wrap.clientWidth
      if (!available) return

      const family = getComputedStyle(text).fontFamily
      const ctx = document.createElement('canvas').getContext('2d')
      if (!ctx) return
      const base = 200
      ctx.font = `400 ${base}px ${family}`
      // @ts-ignore letterSpacing is supported in modern browsers
      if ('letterSpacing' in ctx) ctx.letterSpacing = `${-0.05 * base}px`
      const m = ctx.measureText(name)
      const ink = m.actualBoundingBoxLeft + m.actualBoundingBoxRight
      if (!ink) return

      const scale = available / ink
      text.style.fontSize = `${base * scale}px`
      text.style.marginLeft = `${m.actualBoundingBoxLeft * scale}px`
    }

    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(wrap)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [name])

  const socials: { label: string; href: string }[] = []
  if (profile?.instagram) socials.push({ label: 'Instagram', href: profile.instagram })
  if (profile?.behance) socials.push({ label: 'Behance', href: profile.behance })
  if (profile?.linkedin) socials.push({ label: 'LinkedIn', href: profile.linkedin })
  if (profile?.dribbble) socials.push({ label: 'Dribbble', href: profile.dribbble })

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Works', href: '#works' },
    { label: 'Process', href: '#process' },
    { label: 'Skills', href: '#skills' },
  ]

  const linkClass = 'block transition-opacity duration-200 hover:opacity-60'

  return (
    <footer
      id="contact"
      style={{ ['--guide-color' as string]: 'rgba(255, 255, 255, 0.05)', background: '#131313', color: '#fff' }}
      className="relative flex w-full flex-col justify-between overflow-x-clip rounded-none border-t border-[#eee] pt-[calc(clamp(48px,6vw,110px)+85px)] pb-[calc(7vw+85px)]"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: FRAMER_EASE }}
        className="flex flex-col gap-10 md:flex-row md:justify-between"
      >
        <div>
          <h2
            style={W}
            className="text-[clamp(30px,2.4vw,46px)] font-medium leading-[1.05] tracking-[-0.04em]"
          >
            Let’s collaborate.
          </h2>
          <a
            href={`mailto:${email}`}
            style={W}
            className="mt-3 block text-[clamp(14px,0.9vw,17px)] font-medium tracking-[-0.03em] transition-opacity duration-200 hover:opacity-60"
          >
            {email}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-8 text-left text-[clamp(14px,0.9vw,17px)] font-medium leading-[1.55] tracking-[-0.03em] md:grid-cols-3 md:gap-x-[4vw]">
          <nav>
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} style={W} className={linkClass}>
                {l.label}
              </a>
            ))}
          </nav>

          <div>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                style={W}
                className={linkClass}
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="md:text-right">
            <p style={W}>Dhaka, Bangladesh</p>
            <p style={W}>{time}</p>
            <a href={`tel:${phone.replace(/\s/g, '')}`} style={W} className={linkClass}>
              {phone}
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        ref={wrapRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 64 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: FRAMER_EASE }}
        className="mt-[clamp(60px,8vw,120px)] w-full will-change-transform"
      >
        <h1
          ref={nameRef}
          style={{ ...W, fontWeight: 400, letterSpacing: '-0.05em' }}
          className="m-0 block select-none whitespace-nowrap text-[15vw] leading-[0.8]"
        >
          {name}
        </h1>
      </motion.div>
    </footer>
  )
}