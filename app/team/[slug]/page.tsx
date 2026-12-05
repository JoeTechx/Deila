import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import TeamMemberProfileClient from '@/components/team/TeamMemberProfileClient'
import { getTeamMemberBySlug, teamMembers } from '@/lib/team'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return teamMembers.map((member) => ({ slug: member.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const member = getTeamMemberBySlug(slug)
  if (!member) {
    return { title: 'Team Member — DEILA' }
  }

  return {
    title: `${member.name} — DEILA Team`,
    description: member.shortSummary,
    openGraph: {
      type: 'profile',
      url: `/team/${member.slug}`,
      siteName: 'DEILA',
      title: `${member.name} — DEILA Team`,
      description: member.shortSummary,
      images: [{ url: member.photo }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${member.name} — DEILA Team`,
      description: member.shortSummary,
      images: [member.photo],
    },
  }
}

export default async function TeamMemberPage({ params }: Props) {
  const { slug } = await params
  const member = getTeamMemberBySlug(slug)

  if (!member) {
    notFound()
  }

  return <TeamMemberProfileClient member={member} />
}
