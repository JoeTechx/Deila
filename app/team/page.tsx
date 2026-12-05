import type { Metadata } from 'next'
import TeamPageClient from '@/components/team/TeamPageClient'

export const metadata: Metadata = {
  title: 'Meet the Team — DEILA',
  description:
    'Meet the multidisciplinary team behind DEILA — DASAYO Entrepreneurship Innovation Leadership Academy.',
  openGraph: {
    type: 'website',
    url: '/team',
    siteName: 'DEILA',
    title: 'Meet the Team — DEILA',
    description:
      'Meet the multidisciplinary team driving leadership, entrepreneurship, monitoring & evaluation, and community impact at DEILA.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'DEILA — Meet the Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meet the Team — DEILA',
    description:
      'Meet the multidisciplinary team driving leadership, entrepreneurship, monitoring & evaluation, and community impact at DEILA.',
    images: ['/og-image.png'],
  },
}

type TeamPageProps = {
  searchParams: Promise<{ member?: string }>
}

export default async function TeamPage({ searchParams }: TeamPageProps) {
  const { member } = await searchParams
  return <TeamPageClient key={member ?? 'default'} initialSlug={member} />
}
