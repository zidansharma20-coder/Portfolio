import Image from 'next/image'
import { Reveal } from '@/components/reveal'

export type BrandItem = {
  id: string
  name: string
  logoUrl: string
}

export function Brands({ items = [] }: { items?: BrandItem[] }) {
  const track = items.length > 0 ? [...items, ...items] : []

  return (
    <section id="brands" className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <Reveal>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
          Brands I <span className="font-serif font-normal italic">worked with</span>
        </h2>
      </Reveal>

      <Reveal delay={100}>
        {items.length === 0 ? (
          <div className="mt-6 border-y border-border py-10 text-center text-sm text-muted-foreground">
            No brand logos added yet. Upload logos from the admin dashboard.
          </div>
        ) : (
          <div className="relative mt-6 overflow-hidden py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent md:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent md:w-24"
            />

            <div className="animate-brands-marquee flex w-max items-center gap-6 hover:[animation-play-state:paused]">
              {track.map((brand, idx) => (
                <div
                  key={`${brand.id}-${idx}`}
                  className="group relative h-20 w-44 shrink-0 rounded-2xl bg-gradient-to-br from-white/85 via-white/35 to-black/15 p-[2px] backdrop-blur-md transition-colors duration-300 hover:from-white hover:via-white/55 hover:to-black/20"
                  title={brand.name}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-white/25 backdrop-blur-md">
                    <Image
                      src={brand.logoUrl}
                      alt={brand.name}
                      fill
                      sizes="176px"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-110"
                      unoptimized
                    />
                    {/* Specular glass reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/45 via-white/10 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  )
}

