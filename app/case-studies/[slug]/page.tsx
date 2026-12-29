import { notFound } from 'next/navigation'
import prisma from '@/lib/prisma'
import { SiteFooter } from '@/components/site-footer'
import { CaseStudyDetail, type CaseStudyDetailData } from '@/components/case-study-detail'
import { DEFAULT_CASE_STUDIES } from '@/lib/default-case-studies'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(slug)

  const [record, profile] = await Promise.all([
    prisma.caseStudy.findFirst({
      where: isObjectId
        ? { OR: [{ slug }, { id: slug }] }
        : { slug },
    }),
    prisma.profile.findFirst(),
  ])

  if (!record) {
    const fallback = DEFAULT_CASE_STUDIES.find((c) => c.slug === slug)
    if (!fallback) notFound()
    return (
      <>
        <CaseStudyDetail data={fallback} />
        <SiteFooter profile={profile} />
      </>
    )
  }

  const data: CaseStudyDetailData = {
    id: record.id,
    slug: record.slug,
    brand: record.brand,
    title: record.title,
    year: record.year,
    metric: record.metric,
    metricLabel: record.metricLabel,
    imageUrl: record.imageUrl,
    mark: record.mark,
    link: record.link,

    labelText: record.labelText,
    subtitle: record.subtitle,
    aboutClientLabel: record.aboutClientLabel,
    clientName: record.clientName,
    clientDescription: record.clientDescription,

    clientLogoUrl: record.clientLogoUrl,
    clientLabel: record.clientLabel,
    industryLabel: record.industryLabel,
    industry: record.industry,
    yearLabel: record.yearLabel,
    servicesLabel: record.servicesLabel,
    services: record.services || [],

    heroBannerUrl: record.heroBannerUrl,
    galleryImageLeftUrl: record.galleryImageLeftUrl,
    galleryImageRightUrl: record.galleryImageRightUrl,

    testimonialQuote: record.testimonialQuote,
    testimonialAuthor: record.testimonialAuthor,
    testimonialRole: record.testimonialRole,

    challengesHeading: record.challengesHeading,
    challengesParagraphs: record.challengesParagraphs || [],

    detailStats: (record.detailStats || []).map((s) => ({
      value: s.value,
      label: s.label,
    })),

    solutionHeading: record.solutionHeading,
    solutionParagraphs: record.solutionParagraphs || [],

    resultsHeading: record.resultsHeading,
    resultsIntro: record.resultsIntro,
    resultsBullets: record.resultsBullets || [],

    showHeader: record.showHeader,
    showInfoBar: record.showInfoBar,
    showHeroImage: record.showHeroImage,
    showGallery: record.showGallery,
    showTestimonial: record.showTestimonial,
    showChallenges: record.showChallenges,
    showStats: record.showStats,
    showSolution: record.showSolution,
    showResults: record.showResults,
  }

  return (
    <>
      <CaseStudyDetail data={data} />
      <SiteFooter profile={profile} />
    </>
  )
}
