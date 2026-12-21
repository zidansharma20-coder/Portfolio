'use client'

import { useState } from 'react'

const GRAY = '#787878'
const BLACK = '#131313'

const skills = [
  'Branding',
  'Composition',
  'Typography',
  'Creative Concepting',
  'Visual Design',
]

const move =
  'transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
const SLIDE = 'translateX(clamp(12px,1.6vw,32px))'

export function Skills() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="skills" className="relative w-full py-[clamp(48px,6vw,100px)]">
      <div className="flex flex-col gap-4">
        <h2 className="sec-label m-0" style={{ color: BLACK }}>
          /Skills.
        </h2>
        <p className="sec-headline m-0" style={{ color: BLACK }}>
          Skills &amp; direction
        </p>
      </div>

      <ul
        className="m-0 mt-[clamp(32px,4vw,64px)] list-none border-t border-[#1313138c] p-0"
        onMouseLeave={() => setActive(null)}
      >
        {skills.map((skill, i) => {
          const isActive = active === i
          const style = {
            color: isActive ? BLACK : GRAY,
            transform: isActive ? SLIDE : 'translateX(0)',
          }

          return (
            <li
              key={skill}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(isActive ? null : i)}
              className="flex cursor-pointer items-center justify-between border-b border-[#1313138c] py-[clamp(20px,3.2vw,56px)] outline-none"
            >
              <span
                className={`block text-[clamp(36px,4.6vw,88px)] font-normal leading-[1] tracking-[-0.05em] ${move}`}
                style={style}
              >
                {skill}
              </span>

              <span
                className={`block pr-[clamp(4px,1vw,20px)] text-[clamp(11px,0.8vw,14px)] font-medium tracking-[-0.02em] ${move}`}
                style={style}
              >
                ({i + 1})
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}