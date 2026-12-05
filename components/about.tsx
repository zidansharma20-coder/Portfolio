import Image from 'next/image'
import { Eye, Compass, BookOpen, Megaphone } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const highlights = [
  { icon: Eye, label: 'Creative Visualization' },
  { icon: Compass, label: 'Art Direction' },
  { icon: BookOpen, label: 'Visual Storytelling' },
  { icon: Megaphone, label: 'Brand Communication' },
]

export function About({ profile }: { profile: any }) {
  const profileImg =
    profile?.profileImage && profile.profileImage.trim() !== '' && profile.profileImage !== 'null'
      ? profile.profileImage
      : '/images/zidan-portrait.jpg'

  const name = profile?.name?.trim() ? profile.name : 'Zidan Sharma'
  const role = profile?.role?.trim() ? profile.role : 'Visualizer / Visual Designer'

  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              <span className="size-1.5 rounded-full bg-accent" />
              About Me
            </p>
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
              Behind <span className="font-serif font-normal italic">the visuals</span>
            </h2>
          </div>

          <blockquote className="hidden border-l-2 border-accent pl-4 font-serif text-xl italic text-muted-foreground lg:block">
            &ldquo;Every visual should earn its attention.&rdquo;
          </blockquote>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-8 rounded-3xl border border-border/70 bg-card p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
            <figure className="flex shrink-0 items-center gap-4 md:flex-col md:items-start md:gap-3">
              <div className="relative h-24 w-20 overflow-hidden rounded-2xl bg-neutral-900 sm:h-32 sm:w-28 md:h-36 md:w-32">
                <Image
                  src={profileImg}
                  alt={`Portrait of ${name}`}
                  fill
                  sizes="128px"
                  className="object-cover"
                  unoptimized
                />
              </div>
              <figcaption>
                <p className="text-base font-bold leading-tight text-foreground">{name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{role}</p>
              </figcaption>
            </figure>

            <div className="flex flex-1 flex-col gap-4">
              <p className="text-pretty text-lg font-medium leading-snug text-foreground md:text-xl">
                I&apos;m {profile?.name?.split(' ')[0] || 'Zidan'}, a {role} focused on turning ideas into visuals that communicate, connect and leave an impression.
              </p>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap md:text-base">
                {profile?.aboutText ||
                  'My work combines composition, storytelling, design thinking and visual experimentation to create work that feels intentional and memorable.'}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-medium text-foreground"
                  >
                    <item.icon className="size-3.5 text-accent" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
