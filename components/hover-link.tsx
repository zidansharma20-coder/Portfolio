import Link from 'next/link'
import type { ReactNode } from 'react'

export function HoverLink({
  href,
  label,
  ariaLabel,
  className = '',
  hideLabelOnSmall = false,
  children,
}: {
  href: string
  label: string
  ariaLabel?: string
  className?: string
  hideLabelOnSmall?: boolean
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel ?? label}
      className={`group relative block cursor-pointer overflow-hidden outline-none ${className}`}
    >
      {children}

      {/* dark overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#131313]/40 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      />

      {/* label, fixed in the middle of the box */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-hover:delay-100 group-focus-visible:opacity-100 motion-reduce:transition-none ${
          hideLabelOnSmall ? 'max-sm:hidden' : ''
        }`}
      >
        <span
          className="flex translate-y-2 items-center gap-[6px] whitespace-nowrap rounded-full bg-[#131313] px-[clamp(10px,1vw,16px)] py-[clamp(6px,0.6vw,9px)] text-[clamp(12px,0.95vw,16px)] font-medium leading-none tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none"
          style={{ color: '#fff' }}
        >
          {label}
          <span>→</span>
        </span>
      </span>
    </Link>
  )
}