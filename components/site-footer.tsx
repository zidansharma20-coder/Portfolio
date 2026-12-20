'use client'

import { useEffect, useState } from 'react'

const W = { color: '#fff' }

export function SiteFooter({ profile }: { profile: any }) {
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

  const name = profile?.name?.trim() ? profile.name : 'Zidan Sharma'
  const email = profile?.email?.trim() ? profile.email : 'zidansharma20@gmail.com'
  const phone = profile?.phone?.trim() ? profile.phone : '+8801305586553'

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
      style={{ ['--guide-color' as string]: '#ffffff1a', background: '#131313', color: '#fff' }}
      className="relative flex w-full flex-col justify-between overflow-x-clip rounded-none border-t border-[#eee] px-5 pt-[calc(clamp(48px,6vw,110px)+85px)] pb-[calc(7vw+85px)] md:px-10"
    >
      <div className="flex flex-col gap-10 md:flex-row md:justify-between">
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

          <div>
            <p style={W}>Dhaka, Bangladesh</p>
            <p style={W}>{time}</p>
            <a href={`tel:${phone.replace(/\s/g, '')}`} style={W} className={linkClass}>
              {phone}
            </a>
          </div>
        </div>
      </div>

      <h1
        style={W}
        className="mt-[clamp(60px,8vw,120px)] select-none whitespace-nowrap text-center text-[15.4vw] font-normal leading-[0.8] tracking-[-0.05em]"
      >
        {name}
      </h1>
    </footer>
  )
}