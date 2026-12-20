const W = { color: '#fff' }
const FEATURES = '"blwf" 1, "cv09" 1, "cv03" 1, "cv04" 1, "cv11" 1'

function NavLink({ href, children, arrow, external }: { href: string; children: React.ReactNode; arrow?: boolean; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group flex items-center gap-[10px]"
      style={W}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-300 group-hover:-translate-y-full" style={W}>
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full"
          style={{ color: '#787878' }}
        >
          {children}
        </span>
      </span>
      {arrow && (
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" className="shrink-0">
          <path
            d="M 6.357 10.139 L 5.621 9.402 L 6.96 8.069 C 7.125 7.909 7.305 7.741 7.5 7.568 C 7.699 7.39 7.904 7.215 8.116 7.041 C 8.327 6.863 8.53 6.696 8.725 6.54 C 8.924 6.383 9.106 6.243 9.271 6.121 L 9.093 6.324 C 8.92 6.358 8.744 6.391 8.566 6.425 C 8.393 6.455 8.217 6.48 8.04 6.501 C 7.866 6.518 7.69 6.527 7.513 6.527 L 1 6.527 L 1 5.473 L 7.513 5.473 C 7.69 5.473 7.866 5.484 8.04 5.505 C 8.217 5.522 8.393 5.545 8.566 5.575 C 8.744 5.604 8.92 5.638 9.093 5.676 L 9.271 5.879 C 9.055 5.714 8.808 5.522 8.528 5.302 C 8.253 5.077 7.978 4.847 7.703 4.61 C 7.428 4.373 7.181 4.146 6.96 3.931 L 5.621 2.598 L 6.357 1.861 L 10.496 6 Z"
            fill="#fff"
          />
        </svg>
      )}
    </a>
  )
}

export function Hero({ profile }: { profile?: any }) {
  const name = profile?.name?.trim() ? profile.name : 'Zidan Sharma'

  const socials: { label: string; href: string }[] = []
  if (profile?.instagram) socials.push({ label: 'Instagram', href: profile.instagram })
  if (profile?.behance) socials.push({ label: 'Behance', href: profile.behance })
  if (profile?.linkedin) socials.push({ label: 'LinkedIn', href: profile.linkedin })

  const nav = [
    { label: 'Home', href: '#hero' },
    { label: 'Experience', href: '#experience' },
    { label: 'Works', href: '#works' },
    { label: 'Contact', href: '#contact' },
  ]
  const services = ['Brand Identity', 'Web Design', 'Web Development', 'Packaging']

  const small = 'text-[14px] font-medium leading-[20px] tracking-[-0.06px]'
  const navText = 'text-[14px] font-medium leading-[1.2em] tracking-[-0.06em]'
  const bigText =
    'text-[46px] md:max-[1199px]:text-[58px] min-[1200px]:text-[72px] leading-[1.1em]'

  return (
    <section
      id="hero"
      style={{ ['--guide-color' as string]: '#a3a3a31f', color: '#fff' }}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden px-5 py-10 md:px-10 min-[1200px]:px-[72px]"
    >
      <img src="/hero.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />

      {/* Header (logo + menus) */}
      <header className="absolute inset-x-0 top-0 z-10 grid grid-cols-1 px-5 pt-10 md:grid-cols-2 md:px-10 min-[1200px]:px-[72px]">
        <p
          style={{ ...W, fontFeatureSettings: FEATURES }}
          className="text-[22px] font-medium leading-[1.2em] tracking-[-0.04em]"
        >
          {name}©
        </p>

        <div className={`hidden gap-3 md:flex ${navText}`}>
          <nav className="flex flex-1 flex-col gap-1">
            {nav.map((l) => (
              <NavLink key={l.label} href={l.href}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <nav className="flex flex-1 flex-col gap-1">
            {services.map((s) => (
              <NavLink key={s} href="#works">
                {s}
              </NavLink>
            ))}
          </nav>
          <nav className="flex max-w-[128px] flex-1 flex-col gap-1">
            {socials.map((s) => (
              <NavLink key={s.label} href={s.href} arrow external>
                {s.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Container: fills the space inside the padding (1352 x 562.4 on your screen) */}
      <div className="relative z-[1] flex flex-1 flex-col items-center justify-between">
        <div className="min-h-[40px] w-full" />

        {/* Mid: headline */}
        <div className="flex w-full flex-col items-center gap-[2px] md:flex-row md:justify-between md:gap-0">
          <h1
            style={{ ...W, fontWeight: 500, letterSpacing: '-0.06em', fontFeatureSettings: FEATURES }}
            className={`${bigText} md:flex-1 text-left`}
          >
            Bold design
          </h1>
          <div className="flex items-center gap-[18px] md:flex-1 md:justify-end">
            <span
              style={{
                ...W,
                fontFamily: "'Instrument Serif', Georgia, 'Times New Roman', serif",
                fontStyle: 'italic',
                fontWeight: 400,
                letterSpacing: 0,
              }}
              className={bigText}
            >
              real
            </span>
            <span
              style={{ ...W, fontWeight: 500, letterSpacing: '-0.06em', fontFeatureSettings: FEATURES }}
              className={bigText}
            >
              impact.
            </span>
          </div>
        </div>

        {/* Bottom */}
        <div className={`flex w-full flex-col items-start justify-between gap-4 md:flex-row md:items-end ${small}`} style={{ fontFeatureSettings: FEATURES }}>
          <div className="w-[272px] max-w-full">
            <p style={W}>Content <strong style={{ ...W, fontWeight: 700 }}>Creator</strong></p>
            <p style={W}>Graphic &amp; Web <strong style={{ ...W, fontWeight: 700 }}>Designer</strong></p>
            <p style={W}>
              Powered by <strong style={{ ...W, fontWeight: 700 }}>curiosity (and a lot of coffee)</strong>
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <p style={W}>Made by</p>
            <p style={{ ...W, fontWeight: 700 }}>{name}</p>
          </div>
        </div>
      </div>
    </section>
  )
}