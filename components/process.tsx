'use client'

import { useLayoutEffect, useRef } from 'react'

const W = { color: '#131313' }
const G = { color: '#787878' }
const BIG = 'clamp(52px,8.6vw,160px)' // same size as the big words, used for em-based offsets

type Step = {
  n: string
  left?: string
  right: string
  leftText?: string // description placed right after the left number
  leftExtra?: string // small black line under leftText (e.g. 01—04)
  rightText?: string // description placed just before the right word
  numberSide?: 'left' | 'right'
}

const steps: Step[] = [
  {
    n: '01',
    left: 'Discover',
    right: 'Brief',
    rightText: 'Understand the idea, audience and objective.',
  },
  {
    n: '02',
    left: 'Concept',
    right: 'Direction',
    rightText: 'Turn the brief into a strong visual direction.',
  },
  {
    n: '03',
    left: 'Visualize',
    right: 'Craft',
    leftText: 'Read it again every step of the craft',
    leftExtra: '01—04',
    rightText: 'Build and refine the visual experience.',
  },
  {
    n: '04',
    right: 'Deliver',
    rightText: 'Create polished, purposeful final work.',
    numberSide: 'right',
  },
]

const closing =
  'Every project moves through deliberate stages—from understanding the core objective and shaping visual direction to refining every detail for lasting impact.'

/* Big word whose first (side="left") or last (side="right") letter
   touches the edge of the content area, not just its text box. */
function EdgeWord({ side, children }: { side: 'left' | 'right'; children: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const fit = () => {
      const cs = getComputedStyle(el)
      const size = parseFloat(cs.fontSize)
      const spacing = parseFloat(cs.letterSpacing) || 0
      const ctx = document.createElement('canvas').getContext('2d')
      if (!ctx || !size) return

      ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`

      let shift = 0
      if (side === 'left') {
        // measure only the first letter with no letter-spacing,
        // so its ink edge is exact and not skewed by the negative tracking
        // @ts-ignore letterSpacing is supported in modern browsers
        if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'
        const first = ctx.measureText(children.charAt(0))
        shift = first.actualBoundingBoxLeft // pulls the first letter onto the left edge
      } else {
        // @ts-ignore letterSpacing is supported in modern browsers
        if ('letterSpacing' in ctx) ctx.letterSpacing = `${spacing}px`
        const m = ctx.measureText(children)
        shift = m.width - m.actualBoundingBoxRight // pulls the last letter onto the right edge
      }

      el.style.transform = `translateX(${shift}px)`
    }

    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    window.addEventListener('resize', fit)
    document.fonts?.ready.then(fit)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [children, side])

  return (
    <span
      ref={ref}
      style={W}
      className="inline-block whitespace-nowrap text-[clamp(52px,8.6vw,160px)] font-medium leading-[0.9] tracking-[-0.06em]"
    >
      {children}
    </span>
  )
}

function Num({ children }: { children: string }) {
  return (
    <span
      className="text-[clamp(13px,1.1vw,20px)] font-medium leading-[1.27] tracking-[-0.04em]"
      style={G}
    >
      ({children})
    </span>
  )
}

function Desc({ children }: { children: string }) {
  return (
    <p
      className="m-0 max-w-[260px] text-[clamp(14px,1.35vw,20.8px)] font-medium leading-[1.27] tracking-[-0.04em]"
      style={G}
    >
      {children}
    </p>
  )
}

export function Process() {
  const lastWord = steps[steps.length - 1].right

  return (
    <section id="process" className="relative w-full py-[clamp(48px,6vw,100px)]">
      <div className="flex flex-col gap-4">
        <h2 className="sec-label m-0" style={W}>
          /Process.
        </h2>
        <p className="sec-headline m-0" style={W}>
          Creative process
        </p>
      </div>

      <div className="mt-[clamp(32px,4vw,64px)] w-full border-t border-[#a3a3a31f]">
        {steps.map((s) => (
          <div
            key={s.n}
            className="flex flex-col gap-3 border-b border-[#a3a3a31f] py-[clamp(12px,1.6vw,28px)] md:grid md:grid-cols-[auto_1fr_auto] md:items-start md:gap-6"
          >
            {/* LEFT: word + number (+ optional description and range) */}
            {s.left ? (
              <div className="flex items-start gap-2 justify-self-start">
                <EdgeWord side="left">{s.left}</EdgeWord>
                <div
                  className="flex items-start gap-[1.2vw] md:pt-[0.68em]"
                  style={{ fontSize: BIG }}
                >
                  {s.numberSide !== 'right' && <Num>{s.n}</Num>}
                  {s.leftText && (
                    <div className="flex flex-col gap-[0.4vw]">
                      <Desc>{s.leftText}</Desc>
                      {s.leftExtra && (
                        <span
                          className="text-[clamp(14px,1.35vw,20.8px)] font-medium leading-[1.27] tracking-[-0.04em]"
                          style={W}
                        >
                          {s.leftExtra}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="hidden md:block" />
            )}

            {/* middle spacer */}
            <div className="hidden md:block" />

            {/* RIGHT: description (+ number) just before the word */}
            <div className="flex items-start gap-[1.5vw] justify-self-start md:justify-self-end">
              {(s.rightText || s.numberSide === 'right') && (
                <div
                  className="flex items-start gap-[1.2vw] md:pt-[0.68em]"
                  style={{ fontSize: BIG }}
                >
                  {s.rightText && <Desc>{s.rightText}</Desc>}
                  {s.numberSide === 'right' && <Num>{s.n}</Num>}
                </div>
              )}
              <EdgeWord side="right">{s.right}</EdgeWord>
            </div>
          </div>
        ))}
      </div>

      {/* Closing paragraph: left edge lines up with the last right word, sits below the last row */}
      <div className="flex justify-end pt-[clamp(20px,3vw,48px)]">
        <div className="w-fit max-w-full">
          {/* invisible copy of the word only to give the paragraph the same width */}
          <span
            aria-hidden
            className="invisible block h-0 overflow-hidden whitespace-nowrap text-[clamp(52px,8.6vw,160px)] font-medium leading-[0.9] tracking-[-0.06em]"
          >
            {lastWord}
          </span>
          <p
            className="m-0 w-0 min-w-full text-left text-[clamp(14px,1.35vw,20.8px)] font-medium leading-[1.27] tracking-[-0.04em]"
            style={G}
          >
            {closing}
          </p>
        </div>
      </div>
    </section>
  )
}