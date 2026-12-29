import type { CaseStudyDetailData } from '@/components/case-study-detail'

export const DEFAULT_CASE_STUDIES: CaseStudyDetailData[] = [
  {
    id: 'monet-glow',
    slug: 'monet-glow',
    brand: 'Monet',
    title: 'Monet Glow',
    year: '/2025',
    metric: '45%',
    metricLabel: 'Revenue lift in 4 months',
    imageUrl: '/images/case-study-monet.webp',
    mark: 'monet',
    link: null,

    labelText: 'Case Study',
    subtitle: 'Scaling a modern skincare brand through cohesive visual identity and conversion-focused campaign direction.',
    aboutClientLabel: 'About the Client',
    clientName: 'Monet Glow',
    clientDescription: 'Monet Glow is a direct-to-consumer skincare brand focused on minimal, science-backed formulations designed for everyday routines.',

    clientLogoUrl: null,
    clientLabel: 'Client',
    industryLabel: 'Industry',
    industry: 'Skincare / Beauty',
    yearLabel: 'Year',
    servicesLabel: 'Services',
    services: ['Creative Strategy', 'Art Direction', 'Visual Identity'],

    heroBannerUrl: '/images/case-study-monet.webp',
    galleryImageLeftUrl: '/images/case-study-monet.webp',
    galleryImageRightUrl: '/images/case-study-orbital.webp',

    testimonialQuote: 'The new visual direction finally connected our story with the right audience. Every campaign felt cohesive and intentional.',
    testimonialAuthor: 'Creative Team',
    testimonialRole: 'Monet Glow',

    challengesHeading: 'The Challenges',
    challengesParagraphs: [
      'The brand needed a sharper visual identity that stood out across crowded digital channels while preserving a calm, elevated aesthetic.',
      'Previous campaigns lacked consistency between product storytelling, social visuals, and landing page presentation, making it harder to build immediate trust.',
    ],

    detailStats: [
      { value: '45%', label: 'Revenue lift in 4 months' },
      { value: '3.4x', label: 'ROAS across campaigns' },
      { value: '32%', label: 'Rise in repeat engagement' },
    ],

    solutionHeading: 'Solution Approach',
    solutionParagraphs: [
      'We established a modular visual system anchored in lighting, texture, and crisp editorial typography so every asset felt unmistakably part of the same world.',
      'Each campaign concept was structured around problem, transformation, and proof—pairing atmospheric product visuals with clear, disciplined messaging.',
    ],

    resultsHeading: 'Results & Outlook',
    resultsIntro: 'The refreshed creative direction delivered measurable momentum across channels:',
    resultsBullets: [
      '45% revenue lift within the first four months after launch.',
      'Higher consistency and recall across paid social and web touchpoints.',
      'A scalable visual toolkit empowering faster seasonal campaign rollouts.',
    ],

    showHeader: true,
    showInfoBar: true,
    showHeroImage: true,
    showGallery: true,
    showTestimonial: true,
    showChallenges: true,
    showStats: true,
    showSolution: true,
    showResults: true,
  },
  {
    id: 'orbital-labs',
    slug: 'orbital-labs',
    brand: 'Orbital',
    title: 'Orbital Labs',
    year: '/2024',
    metric: '50%',
    metricLabel: 'More qualified leads',
    imageUrl: '/images/case-study-orbital.webp',
    mark: 'orbital',
    link: null,

    labelText: 'Case Study',
    subtitle: 'Repositioning an emerging product studio with disciplined visual storytelling and a sharper digital presence.',
    aboutClientLabel: 'About the Client',
    clientName: 'Orbital Labs',
    clientDescription: 'Orbital Labs partners with ambitious teams to craft digital products, systems, and forward-thinking brand experiences.',

    clientLogoUrl: null,
    clientLabel: 'Client',
    industryLabel: 'Industry',
    industry: 'Technology / Product',
    yearLabel: 'Year',
    servicesLabel: 'Services',
    services: ['Brand Direction', 'Campaign Visuals', 'Digital Design'],

    heroBannerUrl: '/images/case-study-orbital.webp',
    galleryImageLeftUrl: '/images/case-study-orbital.webp',
    galleryImageRightUrl: '/images/case-study-monet.webp',

    testimonialQuote: 'Our positioning became immediately clearer. Prospects understood our value faster and conversations started at a much higher level.',
    testimonialAuthor: 'Leadership Team',
    testimonialRole: 'Orbital Labs',

    challengesHeading: 'The Challenges',
    challengesParagraphs: [
      'Despite strong technical execution, the existing brand visuals felt generic and failed to communicate the precision behind their work.',
      'Decision-makers struggled to quickly differentiate Orbital Labs from competing studios during early discovery.',
    ],

    detailStats: [
      { value: '50%', label: 'More qualified leads' },
      { value: '2.8x', label: 'Longer session engagement' },
      { value: '38%', label: 'Faster inquiry conversion' },
    ],

    solutionHeading: 'Solution Approach',
    solutionParagraphs: [
      'We stripped back visual clutter in favor of atmospheric photography, crisp typographic hierarchy, and structured information blocks.',
      'The storytelling arc was redesigned around outcomes and proof, giving prospective clients immediate clarity from the first scroll.',
    ],

    resultsHeading: 'Results & Outlook',
    resultsIntro: 'The repositioned brand quickly elevated inbound quality and perception:',
    resultsBullets: [
      '50% increase in qualified inbound leads following the relaunch.',
      'Stronger editorial consistency across decks, web pages, and social content.',
      'Clear foundation prepared for future product launches and case studies.',
    ],

    showHeader: true,
    showInfoBar: true,
    showHeroImage: true,
    showGallery: true,
    showTestimonial: true,
    showChallenges: true,
    showStats: true,
    showSolution: true,
    showResults: true,
  },
]
