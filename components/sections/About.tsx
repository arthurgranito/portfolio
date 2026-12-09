'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useInView } from 'framer-motion'
import { Reveal, Section, SectionHeader, SpotlightCard } from '@/components/shared/primitives'
import { useLanguage } from '@/context/LanguageContext'
import { useCountUp } from '@/hooks/useCountUp'

const stats = [
  { value: 99, prefix: '', suffix: '%', key: 'accuracy' as const, accent: true },
  { value: 75, prefix: '−', suffix: '%', key: 'keys' as const },
  { value: 10, prefix: '', suffix: 'h+', key: 'hours' as const },
  { value: 2, prefix: '', suffix: '', key: 'experience' as const },
]

function Stat({
  value,
  prefix,
  suffix,
  label,
  accent,
  start,
}: {
  value: number
  prefix: string
  suffix: string
  label: string
  accent?: boolean
  start: boolean
}) {
  const count = useCountUp(value, 1600, start)
  return (
    <SpotlightCard className="flex h-full flex-col justify-between p-6">
      <div className="text-5xl font-semibold tabular-nums tracking-[-0.04em]">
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

      <div className="grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
        <Reveal>
          <figure className="relative mx-auto max-w-[300px] sm:max-w-[380px] lg:sticky lg:top-28">
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-violet/20 blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line-strong bg-surface">
              <Image
                src="/arthur-granito.webp"
                alt="Arthur Granito"
                fill
                sizes="(min-width: 1024px) 380px, 90vw"
                className="object-cover object-top"
                priority={false}
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xl font-semibold tracking-tight">Arthur Granito</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{t.hero.role}</p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-background/60 px-3 py-1 font-mono text-[11px] text-muted-foreground backdrop-blur">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
                  {t.hero.location}
                </p>
              </figcaption>
            </div>
          </figure>
        </Reveal>

        <div>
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

          <div ref={ref} className="mt-12 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.key} delay={i * 0.08} className="h-full">
                <Stat
                  value={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  accent={s.accent}
                  label={t.about.stats[s.key]}
                  start={inView}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
