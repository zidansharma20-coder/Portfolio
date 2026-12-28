'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

/* Tuning */
const DURATION_MS = 1800 // how long the fade and rise take
const EASE = 'cubic-bezier(0.45, 0, 0.15, 1)' // soft start, soft landing
const TRIGGER = 0.85 // starts when the section's top is 85% down the screen

export function About({ profile }: { profile: any }) {
  const role = profile?.role?.trim() ? profile.role : 'Visualizer / Visual Designer'

  const section = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)
  const [reduce, setReduce] = useState(false)

  // the section itself never moves, so it gives a steady trigger point
  useEffect(() => {
    const el = section.current
    if (!el) return

    // for people who turned motion off: fade only, no movement
    setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches)

    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        // also plays if the section is already past (menu link, reload halfway down)
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: `0px 0px -${Math.round((1 - TRIGGER) * 100)}% 0px` },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  // one style on one box: label, text and button move together
  const rise: CSSProperties = {
    opacity: shown ? 1 : 0,
    transform: shown || reduce ? 'none' : 'translate3d(0, var(--rise), 0)',
    transition: `opacity ${DURATION_MS}ms ${EASE}, transform ${DURATION_MS}ms ${EASE}`,
  }

  return (
    <section
      ref={section}
      id="about"
      className="w-full bg-transparent px-[20px] pt-[48px] pb-[24px] text-[#131313] [--rise:60px] min-[900px]:px-[48px] min-[900px]:pt-[90px] min-[900px]:[--rise:100px]"
    >
      {/* if JavaScript is off, show everything instead of leaving it invisible */}
      <noscript>
        <style>{'.about-rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>

      <div
        className="about-rise flex w-full flex-col items-start justify-between gap-[32px] min-[900px]:flex-row min-[900px]:gap-0"
        style={rise}
      >
        <p className="m-0 text-[32px] font-medium leading-none tracking-[-0.04em] text-[#131313]">
          /About.
        </p>

        <div className="flex w-full max-w-[750px] flex-col">
          <div className="flex flex-col gap-[20px]">
            <p className="m-0 text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
              I&rsquo;m {profile?.name?.split(' ')[0] || 'Zidan'}, a {role} focused on turning ideas into visuals that communicate, connect and leave an impression.
            </p>
            <p className="m-0 whitespace-pre-wrap text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
              {profile?.aboutText ||
                'My work combines composition, storytelling, design thinking and visual experimentation to create work that feels intentional and memorable.'}
            </p>
          </div>

          <a
            href="#experience"
            className="mt-[24px] flex h-[59px] items-center gap-[12px] self-end rounded-none bg-[#131313] px-[26px] text-[20px] font-medium tracking-[-0.06em] !text-[#FFFFFF]"
          >
            <span>More about me</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}