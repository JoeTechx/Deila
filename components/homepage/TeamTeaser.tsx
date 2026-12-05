'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Users } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '@/components/Reveal'
import TiltCard from '@/components/TiltCard'
import { teamMembers } from '@/lib/team'

export default function TeamTeaser() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="team"
      className="relative overflow-x-clip py-24 md:py-32 scroll-mt-28"
      style={{ background: 'var(--bg)' }}
    >
      {/* Top hairline separator matching DEILA sections */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, var(--border-subtle), transparent)' }}
      />

      {/* Ambient Brand Lighting */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden" aria-hidden>
        <div
          className="absolute -top-[12%] -left-[8%] h-[520px] w-[520px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'radial-gradient(circle, #1B2854 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-[15%] right-[-6%] h-[500px] w-[500px] rounded-full blur-[130px] opacity-15"
          style={{ background: 'radial-gradient(circle, #8B1A1A 0%, transparent 70%)' }}
        />
      </div>

      {/* Kinetic marquee watermark */}
      <div
        className="pointer-events-none absolute inset-0 flex select-none flex-col justify-center overflow-hidden"
        aria-hidden
      >
        <motion.div
          className="flex w-max"
          animate={reduceMotion ? undefined : { x: ['-50%', '0%'] }}
          transition={{ duration: 80, ease: 'linear', repeat: Infinity }}
        >
          {[0, 1].map((c) => (
            <span
              key={c}
              className="shrink-0 whitespace-nowrap pr-[0.4em] text-[10vw] font-black leading-none tracking-tighter approach-watermark"
            >
              ONE VISION · MANY GIFTS · MULTIPLE FUNCTIONS · ONE MOVEMENT ·&nbsp;
            </span>
          ))}
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal from="down" distance={30}>
              <div className="chip-badge mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
                <Users size={13} />
                Meet the Team
              </div>
            </Reveal>

            <h2 className="mb-4 text-4xl font-black leading-[0.92] tracking-tighter sm:text-5xl lg:text-6xl xl:text-7xl">
              <Reveal from="left" delay={0.08} distance={80}>
                The Execution
              </Reveal>
              <Reveal from="right" delay={0.18} distance={80}>
                <span className="text-gradient"> &amp; Impact Team</span>
              </Reveal>
            </h2>

            <Reveal from="up" delay={0.28}>
              <p className="copy-muted max-w-2xl text-base leading-relaxed sm:text-lg">
                Multidisciplinary leaders, strategists, educators, and impact builders turning DEILA&apos;s mandate
                into measurable transformation across communities.
              </p>
            </Reveal>
          </div>

          <Reveal from="right" delay={0.25} distance={40} className="shrink-0">
            <Link
              href="/team"
              className="group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:scale-[1.03]"
              style={{
                background: 'linear-gradient(135deg, var(--cta), var(--cta-hover))',
                boxShadow: '0 10px 30px rgba(139, 26, 26, 0.35)',
              }}
            >
              <span>Explore Full Team</span>
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>

        {/* Compact Portrait Preview Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <Reveal key={member.slug} from="up" delay={0.08 * index} distance={50}>
              <TiltCard className="h-full rounded-3xl">
                <Link
                  href={`/team?member=${member.slug}`}
                  className="group block h-full focus:outline-none"
                >
                  <div className="founder-teaser-card relative flex h-[400px] sm:h-[420px] w-full flex-col justify-between overflow-hidden rounded-3xl p-5">
                    {/* Portrait Photo */}
                    <div className="absolute inset-0">
                      <Image
                        src={member.photo}
                        alt={`${member.name} — ${member.role}`}
                        fill
                        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                        className={`object-cover ${member.photoPosition ?? 'object-top'} transition-transform duration-700 group-hover:scale-105`}
                      />
                    </div>

                    {/* Multi-stage Scrim */}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, #0d1226 0%, rgba(13,18,38,0.92) 38%, rgba(17,26,56,0.52) 64%, rgba(17,26,56,0.08) 88%, transparent 100%)',
                      }}
                    />

                    {/* Top Badge & Index */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="founder-card-badge inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            background: index % 2 === 0 ? '#D64545' : '#c5d5ff',
                            boxShadow: index % 2 === 0 ? '0 0 8px #D64545' : '0 0 8px #c5d5ff',
                          }}
                        />
                        {member.badge}
                      </span>
                      <span className="founder-card-badge rounded-full px-2 py-0.5 text-[10px] font-black tracking-widest">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Bottom Summary */}
                    <div className="relative z-10">
                      <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-[#D64545]">
                        {member.role}
                      </p>
                      <h3 className="founder-card-title mb-2 text-xl font-black tracking-tight leading-snug">
                        {member.name}
                      </h3>
                      <p className="founder-card-desc mb-4 line-clamp-2 text-xs leading-relaxed">
                        {member.shortSummary}
                      </p>

                      <div className="founder-card-cta flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest">
                        <span>Read Full Bio</span>
                        <ArrowRight
                          size={13}
                          className="transition-transform duration-300 group-hover:translate-x-1.5"
                        />
                      </div>
                    </div>

                    {/* Hover Rim Glow */}
                    <div
                      className={`pointer-events-none absolute inset-0 rounded-3xl opacity-0 ring-2 transition-opacity duration-500 group-hover:opacity-75 ${
                        index % 2 === 0 ? 'ring-[#D64545]' : 'ring-[#253470]'
                      }`}
                    />
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
