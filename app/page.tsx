import { Hero } from '@/components/hero'
import { Experience } from '@/components/experience'
import { Brands } from '@/components/brands'
import { Work } from '@/components/work'
import { Process } from '@/components/process'
import { Skills } from '@/components/skills'
import { Stats } from '@/components/stats'
import { Showcase } from '@/components/showcase'
import { SiteFooter } from '@/components/site-footer'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function Page() {
  const [dbProjects, dbExperiences, dbBrands, dbStats, profile] = await Promise.all([
    prisma.project.findMany({ orderBy: { order: 'asc' } }),
    prisma.experience.findMany({ orderBy: { order: 'asc' } }),
    prisma.brand.findMany({ orderBy: { order: 'asc' } }),
    prisma.stat.findMany({ orderBy: { order: 'asc' } }),
    prisma.profile.findFirst(),
  ])

  const mappedProjects = dbProjects.map(p => ({
    slug: p.id,
    title: p.title,
    tagline: p.tags[0] || 'PROJECT',
    category: p.tags[0] || 'Other',
    tags: p.tags,
    description: p.description,
    role: 'Creator',
    year: p.year?.trim() || new Date(p.createdAt).getFullYear().toString(),
    approach: p.link || 'No link provided',
    link: p.link || '',
    image: p.imageUrl || '/placeholder.svg',
  }))

  const mappedExperiences = dbExperiences.map(e => ({
    id: e.id,
    period: e.period,
    role: e.role,
    company: e.company,
    description: e.description,
  }))

  const mappedBrands = dbBrands.map(b => ({
    id: b.id,
    name: b.name,
    logoUrl: b.logoUrl,
  }))

  const mappedStats = dbStats.map(s => ({
    id: s.id,
    target: s.target,
    suffix: s.suffix,
    label: s.label,
  }))

  return (
    <>
      <main>
        <Hero profile={profile} />
        <Stats items={mappedStats} profile={profile} />
        <Showcase
  projects={mappedProjects
    .filter((p) => p.image !== '/placeholder.svg')
    .map((p) => ({ slug: p.slug, title: p.title, image: p.image }))}
/>
        <Brands items={mappedBrands} />
        <Experience items={mappedExperiences} />
        <Skills />
        <Work initialProjects={mappedProjects} />
        <Process />
        <section aria-hidden="true" className="h-[clamp(100px,9.5vw,200px)]" />
      </main>
      <SiteFooter profile={profile} />
    </>
  )
}