import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function ContactCta({ profile }: { profile: any }) {
  const email = profile?.email || 'hello@zidansharma.com'

  return (
    <section id="contact" className="bg-primary py-12 text-primary-foreground md:py-16">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <Reveal>
          <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Have an Idea Worth <span className="font-serif font-normal italic">Visualizing?</span>
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <p className="mx-auto mt-6 max-w-md text-pretty text-lg leading-relaxed text-primary-foreground/70">
            Let&apos;s turn your next idea into something people remember.
          </p>
        </Reveal>

        <Reveal delay={220}>
          <a
            href={`mailto:${email}`}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-black transition-transform hover:scale-[1.03]"
          >
            Start a Conversation
            <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
