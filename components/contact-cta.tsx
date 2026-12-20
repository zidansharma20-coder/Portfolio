'use client'

import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function ContactCta({ profile }: { profile: any }) {
  const email = profile?.email || 'hello@zidansharma.com'

  return (
    <section
      id="contact"
      className="relative overflow-hidden rounded-none border-t border-[#EEE] bg-[var(--dark)] px-[32px] py-20 text-[var(--on-dark)] max-[700px]:px-[20px] md:py-24"
      style={{ '--guide-color': '#ffffff0d' } as React.CSSProperties}
    >
      <div className="relative z-[1] mx-auto w-full max-w-[1280px] text-center">
        <Reveal>
          <h2 className="text-[clamp(16px,1.5vw,24px)] font-medium tracking-[-0.03em] !text-[var(--on-dark)]">
            Let’s collaborate.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <p className="mx-auto mt-6 max-w-md text-[clamp(14px,1.35vw,20.8px)] font-medium leading-[1.27] tracking-[-0.04em] !text-[var(--on-dark)]">
            Let’s turn your next idea into something people remember.
          </p>
        </Reveal>

        <Reveal delay={220}>
          <a
            href={`mailto:${email}`}
            className="mt-8 inline-flex items-center gap-2 rounded-none border border-[#EEE] bg-[var(--on-dark)] px-6 py-3 text-[clamp(10px,0.85vw,13px)] font-medium uppercase leading-[1.3] tracking-[-0.03em] !text-[var(--dark)]"
          >
            Start a Conversation
            <ArrowUpRight className="size-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
