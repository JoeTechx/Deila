'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import { TeamBioSectionCard, TeamCredentialsCard } from '@/components/team/TeamProfileBlocks'
import { teamMembers, type TeamMember } from '@/lib/team'

export default function TeamMemberProfileClient({ member }: { member: TeamMember }) {
  const reduceMotion = useReducedMotion()

  const currentIndex = Math.max(
    0,
    teamMembers.findIndex((m) => m.slug === member.slug)
  )
  const prevMember =
    teamMembers[(currentIndex - 1 + teamMembers.length) % teamMembers.length]
  const nextMember = teamMembers[(currentIndex + 1) % teamMembers.length]

  return (
    <>
      <Navbar />
      <main className="relative z-10 min-h-screen overflow-x-clip">
        {/* Hero */}
        <section className="relative flex items-center overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            <div
              className="absolute -right-[10%] -top-[15%] h-[580px] w-[580px] rounded-full opacity-20 blur-[140px]"
              style={{ background: 'radial-gradient(circle, #1B2854 0%, transparent 70%)' }}
            />
            <div
              className="absolute bottom-[-10%] left-[-8%] h-[520px] w-[520px] rounded-full opacity-15 blur-[140px]"
              style={{ background: 'radial-gradient(circle, #8B1A1A 0%, transparent 70%)' }}
            />
          </div>

          <div
            className="pointer-events-none absolute inset-0 flex select-none items-center overflow-hidden"
            aria-hidden
          >
            <motion.div
              className="flex w-max"
              animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
              transition={{ duration: 75, ease: 'linear', repeat: Infinity }}
            >
              {[0, 1].map((c) => (
                <span
                  key={c}
                  className="shrink-0 whitespace-nowrap pr-[0.4em] text-[12vw] font-black leading-none tracking-tighter approach-watermark"
                >
                  {member.name.toUpperCase()} · DEILA TEAM ·&nbsp;
                </span>
              ))}
            </motion.div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <Reveal from="left" distance={30}>
                <Link
                  href={`/team?member=${member.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--fg-muted)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--fg-dim)] hover:text-[var(--fg)]"
                >
                  <ArrowLeft size={13} /> All Team Members
                </Link>
              </Reveal>
              <Reveal from="left" delay={0.08} distance={30}>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--fg-muted)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--fg-dim)] hover:text-[var(--fg)]"
                >
                  Home
                </Link>
              </Reveal>
            </div>

            <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-10">
              <Reveal from="left" delay={0.08} distance={70} className="lg:col-span-5">
                <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
                  <div
                    className="relative overflow-hidden rounded-3xl shadow-2xl"
                    style={{ aspectRatio: '3/4' }}
                  >
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(max-width:1024px) 90vw, 42vw"
                      className={`object-cover ${member.photoPosition ?? 'object-top'}`}
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1226]/90 via-black/15 to-transparent" />
                    <div
                      className="absolute bottom-4 left-4 right-4 rounded-xl px-4 py-3 backdrop-blur-md"
                      style={{
                        background: 'rgba(10,14,32,0.75)',
                        border: '1px solid rgba(255,255,255,0.14)',
                      }}
                    >
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D64545]">
                        {member.badge}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-white">DEILA Leadership &amp; Team</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <div className="lg:col-span-7">
                <Reveal from="down" distance={30}>
                  <div
                    className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest"
                    style={{
                      background: 'rgba(139,26,26,0.14)',
                      border: '1px solid rgba(214,69,69,0.45)',
                      color: 'var(--accent-red)',
                    }}
                  >
                    <Sparkles size={12} />
                    {member.badge}
                  </div>
                </Reveal>

                <h1 className="mb-4 text-4xl font-black leading-[0.94] tracking-tighter sm:text-5xl lg:text-7xl">
                  <Reveal from="right" delay={0.1} distance={70}>
                    <span className="text-gradient">{member.name}</span>
                  </Reveal>
                </h1>

                <Reveal from="up" delay={0.2}>
                  <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-[var(--fg-muted)] sm:text-base">
                    {member.role}
                  </p>
                </Reveal>

                <Reveal from="up" delay={0.28}>
                  <div className="mb-7 flex flex-wrap gap-2">
                    {member.tags.map((tag) => (
                      <span key={tag} className="chip rounded-full px-3.5 py-1.5 text-xs tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Reveal>

                <Reveal from="up" delay={0.36}>
                  <p className="copy-muted max-w-2xl text-base leading-relaxed">
                    {member.shortSummary}
                  </p>
                </Reveal>

                {member.quote && (
                  <Reveal from="up" delay={0.44}>
                    <blockquote
                      className="mt-7 rounded-2xl p-5"
                      style={{
                        border: '1px solid var(--border-subtle)',
                        background: 'var(--bg-card)',
                      }}
                    >
                      <Quote size={18} className="mb-2" style={{ color: 'var(--accent-red)' }} />
                      <p className="text-sm font-semibold italic leading-relaxed text-[var(--fg)]">
                        &ldquo;{member.quote}&rdquo;
                      </p>
                    </blockquote>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Bio & Credentials */}
        <section className="relative py-20 md:py-28">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{ background: 'linear-gradient(to right, transparent, var(--cta), transparent)' }}
          />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                {member.sections.map((section, idx) => (
                  <Reveal key={section.title} from="up" delay={0.08 * idx} distance={40}>
                    <TeamBioSectionCard section={section} index={idx} />
                  </Reveal>
                ))}
              </div>

              <div className="lg:col-span-4">
                <Reveal from="right" delay={0.15} distance={40}>
                  <div className="sticky top-28">
                    <TeamCredentialsCard
                      highlights={member.highlights}
                      footer={
                        <Link
                          href="/team"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-widest text-white transition-transform duration-300 hover:scale-[1.02]"
                          style={{
                            background: 'linear-gradient(135deg, var(--cta), var(--cta-hover))',
                          }}
                        >
                          <span>Explore Full Team</span>
                          <ArrowRight size={14} />
                        </Link>
                      }
                    />
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Prev / Next Member Switcher */}
            <div className="mt-14 grid gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2">
              <Link
                href={`/team/${prevMember.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-colors duration-300 hover:border-[var(--fg-dim)]"
              >
                <ChevronLeft
                  size={20}
                  className="shrink-0 text-[var(--fg-muted)] transition-transform duration-300 group-hover:-translate-x-1"
                />
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[var(--fg-dim)]">
                    Previous Team Member
                  </span>
                  <span className="block truncate text-base font-bold text-[var(--fg)]">
                    {prevMember.name}
                  </span>
                </div>
              </Link>

              <Link
                href={`/team/${nextMember.slug}`}
                className="group flex items-center justify-end gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 text-right transition-colors duration-300 hover:border-[var(--fg-dim)]"
              >
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[var(--fg-dim)]">
                    Next Team Member
                  </span>
                  <span className="block truncate text-base font-bold text-[var(--fg)]">
                    {nextMember.name}
                  </span>
                </div>
                <ChevronRight
                  size={20}
                  className="shrink-0 text-[var(--fg-muted)] transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
