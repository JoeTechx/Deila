import type { Metadata } from 'next'
import TeamPageClient from '@/components/team/TeamPageClient'

export const metadata: Metadata = {
  title: 'Meet the Team — DEILA',
  description:
    'Meet the multidisciplinary team behind DEILA — DASAYO Entrepreneurship Innovation Leadership Academy.',
  openGraph: {
    title: 'Meet the Team — DEILA',
    description:
      'Meet the multidisciplinary team driving leadership, entrepreneurship, monitoring & evaluation, and community impact at DEILA.',
    images: [{ url: '/deila-brand-logo.jpg' }],
  },
}

type TeamPageProps = {
  searchParams: Promise<{ member?: string }>
}

export default async function TeamPage({ searchParams }: TeamPageProps) {
  const { member } = await searchParams
  return <TeamPageClient key={member ?? 'default'} initialSlug={member} />
}
