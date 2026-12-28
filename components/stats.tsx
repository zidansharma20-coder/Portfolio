'use client'

import { Fragment, useEffect, useRef } from 'react'

export type StatItem = {
  id?: string
  target: number
  suffix: string
  label: string
}

/* Tuning — delayed one-time upward glide with gradual exponential deceleration */
const TRAVEL = 0.52 // vertical rise in screen heights
const DURATION = 2100 // ms for the full silky settle

const CHANCE = 45 // % of word gaps that get extra space (0-100)
const MIN_EXTRA = 0.2 // smallest extra gap, in em
const MAX_EXTRA = 0.9 // largest extra gap, in em

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
// Deeper gradual deceleration: moves smoothly early, coasts noticeably slower into rest
const easeOutGradual = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

/* Same input always gives the same output, so server and browser match */
function extraGap(block: number, line: number, word: number) {
  const h =
    (Math.imul(block + 1, 73856093) ^
      Math.imul(line + 1, 83492791) ^
      Math.imul(word + 1, 19349663)) >>>
    0
  if (h % 100 >= CHANCE) return 0
  const t = ((h >>> 8) % 100) / 100
  return Number((MIN_EXTRA + t * (MAX_EXTRA - MIN_EXTRA)).toFixed(2))
}

function SpacedText({ text, block }: { text: string; block: number }) {
  const lines = text.split(/\r?\n/)
  return (
    <>
      {lines.map((line, l) => {
        const words = line.trim().split(/\s+/).filter(Boolean)
        return (
          <Fragment key={l}>
            {words.map((w, i) => {
              const extra = i < words.length - 1 ? extraGap(block, l, i) : 0
              return (
                <Fragment key={i}>
                  <span style={extra ? { marginRight: `${extra}em` } : undefined}>{w}</span>
                  {i < words.length - 1 ? ' ' : null}
                </Fragment>
              )
            })}
            {l < lines.length - 1 ? <br /> : null}
          </Fragment>
        )
      })}
    </>
  )
}

export function Stats({
  items = [],
  profile,
}: {
  items?: StatItem[]
  profile?: any
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const labelEl = labelRef.current
    const el = contentRef.current
    if (!section || !el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const setTransform = (px: number) => {
      const transform = `translate3d(0, ${px}px, 0)`
      el.style.transform = transform
      if (labelEl) labelEl.style.transform = transform
    }

    if (reduce) {
      setTransform(0)
      return
    }

    // If the user is already scrolled past/inside #about (e.g. scrolling up from below),
    // keep it completely still in its final position with zero animation.
    const initialRect = section.getBoundingClientRect()
    if (initialRect.top < window.innerHeight * 0.5) {
      setTransform(0)
      return
    }

    const startOffset = window.innerHeight * TRAVEL
    setTransform(startOffset)

    let raf = 0
    let played = false

    const playOnce = () => {
      if (played) return
      played = true
      const startTime = performance.now()
      const from = window.innerHeight * TRAVEL

      const tick = (now: number) => {
        const t = clamp01((now - startTime) / DURATION)
        setTransform((1 - easeOutGradual(t)) * from)
        if (t < 1) {
          raf = requestAnimationFrame(tick)
        } else {
          setTransform(0)
          raf = 0
        }
      }

      raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        // Scrolling up from below: snap straight to rest and stay still
        if (entry.boundingClientRect.top < 0) {
          played = true
          setTransform(0)
          io.disconnect()
          return
        }
        // Scrolling down from above: play the one-time upward glide
        playOnce()
        io.disconnect()
      },
      // Trigger slightly later (~22% of the viewport shows #about before rising)
      { rootMargin: '0px 0px -22% 0px', threshold: 0.01 },
    )

    io.observe(section)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const headline =
    profile?.aboutText?.trim() ||
    'Creating striking visuals, compositions and creative experiences that stand out.'
  const subtext =
    profile?.bio?.trim() ||
    'From concept development to final art direction, every visual system is crafted to help brands, campaigns, and ideas communicate with clarity and impact.'

  return (
    <section
      ref={sectionRef}
      id="about"
      className="flex w-full flex-col items-start justify-between gap-[32px] bg-transparent px-[20px] pt-[48px] pb-[40px] text-[#131313] min-[900px]:flex-row min-[900px]:gap-0 min-[900px]:px-[48px] min-[900px]:pt-[90px] min-[900px]:pb-[48px]"
      aria-label="About"
    >
      <p
        ref={labelRef}
        className="m-0 shrink-0 text-[32px] font-medium leading-none tracking-[-0.04em] text-[#131313] will-change-transform"
        style={{ transform: 'translate3d(0, 0px, 0)' }}
      >
        /About.
      </p>

      <div
        ref={contentRef}
        className="flex w-full max-w-[750px] flex-col will-change-transform"
        style={{ transform: 'translate3d(0, 0px, 0)' }}
      >
        <div className="flex flex-col gap-[20px]">
          <p className="m-0 whitespace-pre-line text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
            <SpacedText text={headline} block={0} />
          </p>

          <p className="m-0 whitespace-pre-line text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
            <SpacedText text={subtext} block={1} />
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
    </section>
  )
}
