'use client'

import { Reveal, Section, SectionHeader } from '@/components/shared/primitives'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

const METRIC = /(\d+% (?:to|para) \d+%|\d+ (?:of|de) \d+|\d+%|\d+\+ ?\w+)/

export function Experience() {
  const { t } = useLanguage()

  return (
    <Section id="experience">
      <SectionHeader index="02" label={t.experience.subtitle} title={t.experience.title} />

      <div role="list" className="relative border-t border-line">
        {t.experience.jobs.map((job, i) => {
          const current = /Present|Presente/.test(job.period)
          const featured = i === 0
          return (
            <Reveal key={`${job.company}-${i}`} delay={0.04 * i}>
              <div
                role="listitem"
                className="group relative grid gap-6 border-b border-line py-10 md:grid-cols-[220px_1fr] md:gap-12 md:py-12"
              >
                <div className="pointer-events-none absolute inset-y-0 -left-5 -right-5 -z-10 rounded-2xl bg-white/[0.02] opacity-0 transition-opacity group-hover:opacity-100 md:-left-8 md:-right-8" />

                <div className="space-y-2 font-mono text-xs text-muted-foreground">
                  <p className="text-foreground/80">{job.period}</p>
                  <p className="text-subtle">{job.location}</p>
                  {current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {t.experience.now}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className={cn('font-semibold tracking-[-0.03em]', featured ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl')}>
                    {job.company}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground md:text-base">{job.role}</p>

                  <ul className="mt-6 space-y-3">
                    {job.bullets.map((b, bi) => (
                      <li key={bi} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                        <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                        <span className="transition-colors group-hover:text-foreground/85">
                          {b.split(METRIC).map((part, pi) =>
                            pi % 2 === 1 ? (
                              <strong key={pi} className="font-medium text-foreground">
                                {part}
                              </strong>
                            ) : (
                              part
                            ),
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
