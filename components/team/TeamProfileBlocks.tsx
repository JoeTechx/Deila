import { Award } from 'lucide-react'
import type { TeamBioSection } from '@/lib/team'

export function TeamCredentialsCard({
  highlights,
  footer,
}: {
  highlights: string[]
  footer?: React.ReactNode
}) {
  return (
    <div
      className="rounded-2xl p-6"
      style={{
        background: 'var(--card-dark-bg)',
        border: '1px solid var(--card-dark-border)',
      }}
    >
      <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-red)]">
        <Award size={15} />
        <span>Key Roles &amp; Credentials</span>
      </div>
      <ul className="space-y-3">
        {highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: 'var(--accent-red)' }}
            />
            <span className="copy-muted">{item}</span>
          </li>
        ))}
      </ul>
      {footer ? (
        <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">{footer}</div>
      ) : null}
    </div>
  )
}

export function TeamBioSectionCard({
  section,
  index,
}: {
  section: TeamBioSection
  index: number
}) {
  return (
    <div
      className="rounded-2xl p-6 sm:p-7"
      style={{
        background: 'var(--card-dark-bg)',
        border: '1px solid var(--card-dark-border)',
      }}
    >
      <div className="mb-3 flex items-center gap-3">
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-black"
          style={{
            background: 'color-mix(in srgb, var(--accent-red) 15%, transparent)',
            color: 'var(--accent-red)',
            border: '1px solid color-mix(in srgb, var(--accent-red) 35%, transparent)',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="text-sm font-black uppercase tracking-widest text-[var(--fg)]">
          {section.title}
        </h3>
      </div>

      <div className="space-y-3">
        {section.paragraphs.map((para, pIdx) => (
          <p key={pIdx} className="copy-muted text-sm leading-relaxed sm:text-base">
            {para}
          </p>
        ))}
      </div>
    </div>
  )
}
