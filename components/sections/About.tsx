'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Reveal, Section, SectionHeader, SpotlightCard } from '@/components/shared/primitives'
import { useLanguage } from '@/context/LanguageContext'
import { useCountUp } from '@/hooks/useCountUp'

const stats = [
  { value: 99, prefix: '', suffix: '%', key: 'accuracy' as const, accent: true },
  { value: 75, prefix: '−', suffix: '%', key: 'keys' as const },
  { value: 10, prefix: '', suffix: 'h+', key: 'hours' as const },
  { value: 2025, prefix: '', suffix: '', key: 'experience' as const, noCount: true },
]

function Stat({
  value,
  prefix,
  suffix,
  label,
  accent,
  noCount,
  start,
}: {
  value: number
  prefix: string
  suffix: string
  label: string
  accent?: boolean
  noCount?: boolean
  start: boolean
}) {
  const counted = useCountUp(value, 1600, start && !noCount)
  const count = noCount ? value : counted
  return (
    <SpotlightCard className="flex h-full flex-col justify-between p-6">
      <div className="text-5xl font-semibold tabular-nums tracking-[-0.04em] md:text-6xl">
        {prefix}
        {count}
        <span className={accent ? 'text-accent' : 'text-muted-foreground'}>{suffix}</span>
      </div>
      <p className="mt-6 text-sm leading-snug text-muted-foreground">{label}</p>
    </SpotlightCard>
  )
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function About() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const highlightRegex = new RegExp(`(${t.about.highlights.map(escapeRegExp).join('|')})`, 'g')

  return (
    <Section id="about">
      <SectionHeader index="01" label={t.about.subtitle} title={t.about.title} />

      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <Reveal>
          <p className="text-xl leading-[1.6] text-muted-foreground md:text-2xl md:leading-[1.55]">
            {t.about.text.split(highlightRegex).map((part, i) =>
              t.about.highlights.includes(part) ? (
                <span key={i} className="text-foreground">
                  {part}
                </span>
              ) : (
                <span key={i}>{part}</span>
              ),
            )}
          </p>
        </Reveal>

        <div ref={ref} className="grid grid-cols-2 gap-3 self-start">
          {stats.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.08} className="h-full">
              <Stat
                value={s.value}
                prefix={s.prefix}
                suffix={s.suffix}
                accent={s.accent}
                noCount={'noCount' in s && s.noCount}
                label={t.about.stats[s.key]}
                start={inView}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
