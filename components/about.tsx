'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

/* Tuning */
const SLIDE_MS = 5000 // how long the whole rise takes (was 3400)
const FADE_MS = 3400 // how long the fade-in takes (was 2600)
const SLIDE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)' // fast start, then a long slow-motion ending
const FADE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const TRIGGER = 0.7 // plays when the block's top edge is 70% down the screen (lower = starts later)

export function About({ profile }: { profile: any }) {
  const role = profile?.role?.trim() ? profile.role : 'Visualizer / Visual Designer'

  const holder = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  const [done, setDone] = useState(false)

  // the holder never moves, so the trigger is measured from the block's real position
  useEffect(() => {
    const el = holder.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      setDone(true)
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        // also plays if the block is already past the line (menu link, reload halfway down)
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * TRIGGER) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: `0px 0px -${(1 - TRIGGER) * 100}% 0px` },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  // after it has landed, drop the animation hints so the text is perfectly sharp
  useEffect(() => {
    if (!shown || done) return
    const t = setTimeout(() => setDone(true), Math.max(SLIDE_MS, FADE_MS) + 100)
    return () => clearTimeout(t)
  }, [shown, done])

  // the label and the content share this style, so they move as one
  const rise: CSSProperties = {
    opacity: shown ? 1 : 0,
    transform: done ? 'none' : shown ? 'translate3d(0,0,0)' : 'translate3d(0,var(--rise),0)',
    transition: `opacity ${FADE_MS}ms ${FADE_EASE}, transform ${SLIDE_MS}ms ${SLIDE_EASE}`,
    willChange: done ? 'auto' : 'opacity, transform',
  }

  return (
    <section
      id="about"
      className="flex w-full flex-col items-start justify-between gap-[32px] bg-transparent px-[20px] pt-[48px] pb-[24px] text-[#131313] [--rise:60px] min-[900px]:flex-row min-[900px]:gap-0 min-[900px]:px-[48px] min-[900px]:pt-[90px] min-[900px]:pb-[24px] min-[900px]:[--rise:100px]"
    >
      {/* if JavaScript is off, show everything instead of leaving it invisible */}
      <noscript>
        <style>{'.about-rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>

      <p
        className="about-rise m-0 text-[32px] font-medium leading-none tracking-[-0.04em] text-[#131313]"
        style={rise}
      >
        /About.
      </p>

      <div ref={holder} className="flex w-full max-w-[750px] flex-col">
        <div className="about-rise flex w-full flex-col" style={rise}>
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