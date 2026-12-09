'use client'

import { GraduationCap } from 'lucide-react'
import { Reveal, Section, SectionHeader, SpotlightCard } from '@/components/shared/primitives'
import { useLanguage } from '@/context/LanguageContext'

export function Education() {
  const { t } = useLanguage()

  return (
    <Section id="education">
      <SectionHeader index="05" label={t.education.subtitle} title={t.education.title} />

      <div className="grid gap-3 md:grid-cols-2">
        {t.education.schools.map((school, i) => (
          <Reveal key={school.institution} delay={i * 0.08} className="h-full">
            <SpotlightCard className="flex h-full flex-col p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.03]">
                  <GraduationCap size={18} className="text-muted-foreground" />
                </span>
                <span className="text-right font-mono text-[11px] leading-relaxed text-subtle">{school.period}</span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">{school.degree}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {school.institution} · {school.location}
              </p>
              <div className="mt-auto pt-6">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">{t.education.subjects}</p>
                <div className="flex flex-wrap gap-1.5">
                  {school.subjects.map((s) => (
                    <span key={s} className="rounded-md border border-line px-2 py-1 text-xs text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
