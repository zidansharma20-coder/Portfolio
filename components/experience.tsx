import { Reveal } from '@/components/reveal'

export type ExperienceItem = {
  id: string
  period: string
  role: string
  company: string
  description: string
}

export function Experience({ items = [] }: { items?: ExperienceItem[] }) {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <Reveal>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
          Work <span className="font-serif font-normal italic">Experience</span>
        </h2>
      </Reveal>

      <Reveal delay={100}>
        {items.length === 0 ? (
          <div className="mt-6 border-y border-border py-10 text-sm text-muted-foreground">
            No experience entries added yet. Add roles from the admin dashboard.
          </div>
        ) : (
          <div className="mt-6 border-b border-border">
            {items.map((item) => (
              <article
                key={item.id}
                className="group border-t border-border transition-colors hover:border-accent"
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="py-3 pr-4 md:col-span-2">
                    <span className="text-xs font-medium uppercase tracking-wide tabular-nums text-muted-foreground transition-colors group-hover:text-foreground md:text-[13px]">
                      {item.period}
                    </span>
                  </div>

                  <div className="pb-2 md:col-span-7 md:border-l md:border-border md:px-4 md:py-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground transition-colors group-hover:text-foreground md:text-[13px]">
                      {item.role}
                    </h3>
                  </div>

                  <div className="pb-3 md:col-span-3 md:border-l md:border-border md:py-3 md:pl-4">
                    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground transition-colors group-hover:text-foreground md:text-[13px]">
                      {item.company}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 border-t border-border md:grid-cols-12">
                  <div className="py-4 md:col-span-7 md:col-start-3 md:px-4 md:py-5">
                    <p className="text-xs leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground md:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  )
}
