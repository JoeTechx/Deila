'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import TiltCard from '@/components/TiltCard'
import { TeamBioSectionCard, TeamCredentialsCard } from '@/components/team/TeamProfileBlocks'
import { getTeamMemberBySlug, teamMembers, type TeamMember } from '@/lib/team'

export default function TeamPageClient({ initialSlug }: { initialSlug?: string }) {
  const reduceMotion = useReducedMotion()
  const spotlightRef = useRef<HTMLDivElement>(null)

  const initialMember = getTeamMemberBySlug(initialSlug) ?? teamMembers[0]
  const [selectedSlug, setSelectedSlug] = useState<string>(initialMember.slug)

  const activeIndex = Math.max(
    0,
    teamMembers.findIndex((m) => m.slug === selectedSlug)
  )
  const activeMember: TeamMember = teamMembers[activeIndex] ?? teamMembers[0]

  const selectMember = (slug: string, shouldScroll = false) => {
    setSelectedSlug(slug)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('member', slug)
      window.history.replaceState(null, '', url.toString())
    }
    if (shouldScroll && spotlightRef.current) {
      spotlightRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const prevMember =
    teamMembers[(activeIndex - 1 + teamMembers.length) % teamMembers.length]
  const nextMember = teamMembers[(activeIndex + 1) % teamMembers.length]

  return (
    <>
      <Navbar />
      <main className="relative z-10 min-h-screen overflow-x-clip">
        {/* ══════════════════════════════════════
            HERO HEADER
        ══════════════════════════════════════ */}
        <section className="relative flex items-center overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
          {/* Ambient radial glow */}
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

          {/* Kinetic watermark */}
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
                  ONE VISION · MANY GIFTS · MULTIPLE FUNCTIONS · ONE MOVEMENT ·&nbsp;
                </span>
              ))}
            </motion.div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Reveal from="left" distance={30}>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--fg-muted)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--fg-dim)] hover:text-[var(--fg)]"
                >
                  <ArrowLeft size={13} /> Back to DEILA
                </Link>
              </Reveal>

              <Reveal from="right" distance={30}>
                <Link
                  href="/founder"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--fg-muted)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--fg-dim)] hover:text-[var(--fg)]"
                >
                  <span>Meet the Founders</span>
                  <ArrowRight size={13} />
                </Link>
              </Reveal>
            </div>

            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <Reveal from="down" distance={30}>
                  <div className="chip-badge mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest">
                    <Users size={13} />
                    DEILA Leadership &amp; Core Team
                  </div>
                </Reveal>

                <h1 className="text-4xl font-black leading-[0.9] tracking-tighter sm:text-6xl lg:text-7xl xl:text-8xl">
                  <Reveal from="left" delay={0.08} distance={80}>
                    The People
                  </Reveal>
                  <Reveal from="right" delay={0.2} distance={80}>
                    <span className="text-gradient"> Driving Impact</span>
                  </Reveal>
                </h1>
              </div>

              <div className="lg:col-span-4">
                <Reveal from="up" delay={0.3}>
                  <p className="copy-muted text-sm leading-relaxed sm:text-base">
                    Select any team member below to read their full story, areas of expertise, and
                    contributions — or open their dedicated profile page to share.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            INTERACTIVE TEAM ROSTER STRIP
        ══════════════════════════════════════ */}
        <section className="relative pb-12 md:pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--fg-muted)]">
                Select a Team Member ({String(teamMembers.length).padStart(2, '0')})
              </span>
              <span className="hidden text-xs font-medium text-[var(--fg-dim)] sm:inline">
                Viewing {String(activeIndex + 1).padStart(2, '0')} of{' '}
                {String(teamMembers.length).padStart(2, '0')}
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member, index) => {
                const isActive = member.slug === activeMember.slug
                return (
                  <Reveal key={member.slug} from="up" delay={0.06 * index} distance={35}>
                    <TiltCard className="h-full rounded-2xl">
                      <button
                        type="button"
                        onClick={() => selectMember(member.slug, true)}
                        aria-pressed={isActive}
                        className={`founder-teaser-card group relative flex h-[290px] w-full flex-col justify-between overflow-hidden rounded-2xl p-4 text-left transition-all duration-300 focus:outline-none ${
                          isActive
                            ? 'ring-2 ring-[#D64545] shadow-[0_20px_50px_rgba(139,26,26,0.35)]'
                            : 'opacity-85 hover:opacity-100'
                        }`}
                      >
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                          className={`object-cover ${member.photoPosition ?? 'object-top'} transition-transform duration-500 group-hover:scale-105`}
                        />

                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background: isActive
                              ? 'linear-gradient(to top, #0d1226 0%, rgba(13,18,38,0.88) 42%, rgba(139,26,26,0.22) 72%, rgba(17,26,56,0.10) 100%)'
                              : 'linear-gradient(to top, #0d1226 0%, rgba(13,18,38,0.88) 38%, rgba(17,26,56,0.45) 70%, rgba(17,26,56,0.12) 100%)',
                          }}
                        />

                        {/* Top status */}
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                              isActive
                                ? 'bg-[#8B1A1A] text-white shadow-[0_0_16px_rgba(214,69,69,0.5)]'
                                : 'founder-card-badge'
                            }`}
                          >
                            {isActive ? 'Viewing Profile' : member.badge}
                          </span>
                          <span className="founder-card-badge rounded-full px-2 py-0.5 text-[10px] font-black">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Bottom name */}
                        <div className="relative z-10">
                          <p className="mb-0.5 line-clamp-1 text-[10px] font-bold uppercase tracking-wider text-[#D64545]">
                            {member.role}
                          </p>
                          <h2 className="founder-card-title text-lg font-black leading-tight tracking-tight">
                            {member.name}
                          </h2>
                        </div>
                      </button>
                    </TiltCard>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            PROFILE SPOTLIGHT (DETAILED BIO VIEW)
        ══════════════════════════════════════ */}
        <section ref={spotlightRef} className="relative py-12 md:py-20 scroll-mt-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{ background: 'linear-gradient(to right, transparent, var(--cta), transparent)' }}
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMember.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Left Column: Portrait, Quote, Credentials */}
                <div className="space-y-6 lg:col-span-5">
                  <div className="relative overflow-hidden rounded-3xl shadow-2xl" style={{ aspectRatio: '3/4' }}>
                    <Image
                      src={activeMember.photo}
                      alt={`${activeMember.name} — ${activeMember.role}`}
                      fill
                      sizes="(max-width:1024px) 95vw, 40vw"
                      className={`object-cover ${activeMember.photoPosition ?? 'object-top'}`}
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1226]/90 via-[#0d1226]/20 to-transparent" />
                    <div
                      className="absolute bottom-4 left-4 right-4 rounded-2xl p-4 backdrop-blur-md"
                      style={{
                        background: 'rgba(10,14,32,0.78)',
                        border: '1px solid rgba(255,255,255,0.14)',
                      }}
                    >
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D64545]">
                        {activeMember.badge}
                      </p>
                      <p className="mt-1 text-base font-black text-white">{activeMember.name}</p>
                      <p className="text-xs text-white/75">{activeMember.role}</p>
                    </div>
                  </div>

                  {activeMember.quote && (
                    <div
                      className="rounded-2xl p-6"
                      style={{
                        background: 'var(--card-dark-bg)',
                        border: '1px solid color-mix(in srgb, var(--accent-red) 35%, var(--card-dark-border))',
                      }}
                    >
                      <Quote size={20} className="mb-3" style={{ color: 'var(--accent-red)' }} />
                      <blockquote className="text-sm font-semibold italic leading-relaxed text-[var(--fg)]">
                        &ldquo;{activeMember.quote}&rdquo;
                      </blockquote>
                    </div>
                  )}

                  {/* Key Roles & Academic Credentials */}
                  <TeamCredentialsCard highlights={activeMember.highlights} />
                </div>

                {/* Right Column: Name, Tags, Structured Bio Sections */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <div
                        className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-black uppercase tracking-widest"
                        style={{
                          background: 'rgba(139,26,26,0.14)',
                          border: '1px solid rgba(214,69,69,0.45)',
                          color: 'var(--accent-red)',
                        }}
                      >
                        <Sparkles size={12} />
                        Profile {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(teamMembers.length).padStart(2, '0')}
                      </div>

                      <Link
                        href={`/team/${activeMember.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--fg)] transition-colors duration-300 hover:border-[var(--fg-dim)]"
                      >
                        <span>Dedicated Profile Page</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>

                    <h2 className="mb-3 text-3xl font-black leading-[0.95] tracking-tighter sm:text-5xl lg:text-6xl">
                      <span className="text-gradient">{activeMember.name}</span>
                    </h2>

                    <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-[var(--fg-muted)] sm:text-base">
                      {activeMember.role}
                    </p>

                    <div className="mb-8 flex flex-wrap gap-2">
                      {activeMember.tags.map((tag) => (
                        <span
                          key={tag}
                          className="chip rounded-full px-3.5 py-1.5 text-xs tracking-wide"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Structured Bio Cards */}
                    <div className="space-y-5">
                      {activeMember.sections.map((section, idx) => (
                        <TeamBioSectionCard key={section.title} section={section} index={idx} />
                      ))}
                    </div>
                  </div>

                  {/* Chapter-style Previous / Next Member Controls */}
                  <div className="mt-8 grid gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => selectMember(prevMember.slug, true)}
                      className="group flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-left transition-colors duration-300 hover:border-[var(--fg-dim)]"
                    >
                      <ChevronLeft
                        size={18}
                        className="shrink-0 text-[var(--fg-muted)] transition-transform duration-300 group-hover:-translate-x-1"
                      />
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-[var(--fg-dim)]">
                          Previous Member
                        </span>
                        <span className="block truncate text-sm font-bold text-[var(--fg)]">
                          {prevMember.name}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => selectMember(nextMember.slug, true)}
                      className="group flex items-center justify-end gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-right transition-colors duration-300 hover:border-[var(--fg-dim)]"
                    >
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-[var(--fg-dim)]">
                          Next Member
                        </span>
                        <span className="block truncate text-sm font-bold text-[var(--fg)]">
                          {nextMember.name}
                        </span>
                      </div>
                      <ChevronRight
                        size={18}
                        className="shrink-0 text-[var(--fg-muted)] transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ══════════════════════════════════════
            ECOSYSTEM BRIDGE CTA
        ══════════════════════════════════════ */}
        <section className="relative overflow-hidden py-20 md:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{ background: 'linear-gradient(to right, transparent, var(--border-subtle), transparent)' }}
          />
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <Reveal from="up" distance={30}>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[var(--accent-red)]">
                One Movement · Limitless Impact
              </p>
              <h2 className="mb-6 text-3xl font-black tracking-tight sm:text-5xl">
                Want to collaborate or <span className="text-gradient">join the movement?</span>
              </h2>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/#join"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition-transform duration-300 hover:scale-[1.03]"
                  style={{
                    background: 'linear-gradient(135deg, var(--cta), var(--cta-hover))',
                  }}
                >
                  <span>Join DEILA</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/founder"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--fg)] transition-colors duration-300 hover:border-[var(--fg-dim)]"
                >
                  <span>Meet the Founders</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
