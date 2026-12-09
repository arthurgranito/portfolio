'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/site'

const ease = [0.22, 1, 0.36, 1] as const

function EvalCard() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [pct, setPct] = useState(35)
  const [cases, setCases] = useState(49)

  useEffect(() => {
    if (!inView) return
    const a = animate(35, 99, {
      duration: 2.4,
      delay: 1.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setPct(Math.round(v)),
    })
    const b = animate(49, 138, {
      duration: 2.4,
      delay: 1.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setCases(Math.round(v)),
    })
    return () => {
      a.stop()
      b.stop()
    }
  }, [inView])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.1, delay: 0.6, ease }}
      className="relative [perspective:1200px]"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/15 via-white/[0.04] to-transparent" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl bg-surface/90 shadow-[0_40px_120px_-30px_rgba(124,92,255,0.35)] backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 font-mono text-[11px] text-muted-foreground">{t.hero.eval.file}</span>
        </div>

        <div className="space-y-6 p-5 md:p-6">
          <div className="font-mono text-[11px] leading-relaxed text-muted-foreground">
            <p>
              <span className="text-accent">$</span> pytest evals/ --conversations
            </p>
            <p className="text-subtle">› {t.hero.eval.running}…</p>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-6xl font-semibold tabular-nums tracking-[-0.04em] md:text-7xl">
                {pct}
                <span className="text-accent">%</span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">text-to-SQL accuracy</p>
            </div>
            <div className="text-right font-mono text-[11px] text-muted-foreground">
              <p>
                <span className="text-foreground tabular-nums">{cases}</span>/139 {t.hero.eval.passed}
              </p>
              <p className="mt-1">
                <span className="text-foreground">0</span> {t.hero.eval.wrong}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { label: t.hero.eval.before, value: 35, dim: true },
              { label: t.hero.eval.after, value: pct, dim: false },
            ].map((row) => (
              <div key={row.label} className="grid grid-cols-[64px_1fr_40px] items-center gap-3 font-mono text-[11px]">
                <span className="text-muted-foreground">{row.label}</span>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className={row.dim ? 'h-full rounded-full bg-white/25' : 'h-full rounded-full bg-accent shadow-[0_0_20px_rgba(198,255,61,0.6)]'}
                    style={{ width: `${row.value}%` }}
                  />
                </div>
                <span className="text-right tabular-nums text-muted-foreground">{row.value}%</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['LangGraph', 'PostgreSQL', 'sqlglot', 'Django', 'JWT'].map((s) => (
              <span key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 px-1 text-xs leading-relaxed text-subtle">{t.hero.eval.caption}</p>
    </motion.div>
  )
}

export function Hero() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, delay, ease },
  })

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 md:pt-36"
    >
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-40 right-[-10%] h-[640px] w-[640px] rounded-full bg-violet/25 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[520px] w-[520px] rounded-full bg-accent/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(520px circle at var(--mx, 70%) var(--my, 30%), rgba(198,255,61,0.06), transparent 55%)',
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1200px] flex-1 items-center gap-14 px-5 md:px-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <motion.div {...fade(0.1)}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pl-2.5 pr-3.5 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-line-strong hover:text-foreground"
            >
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-accent" />
              {t.hero.status}
            </a>
          </motion.div>

          <motion.p {...fade(0.2)} className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Arthur Granito — {t.hero.role}
          </motion.p>

          <h1 className="mt-5 text-[clamp(2.75rem,7.2vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            <motion.span {...fade(0.3)} className="text-gradient block">
              {t.hero.headline_a}
            </motion.span>
            <motion.span {...fade(0.42)} className="block font-serif font-normal italic tracking-[-0.02em] text-accent">
              {t.hero.headline_b}
            </motion.span>
          </h1>

          <motion.p {...fade(0.55)} className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {t.hero.intro}
          </motion.p>

          <motion.div {...fade(0.65)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
            >
              {t.hero.cta_projects}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium transition-colors hover:border-foreground/50 hover:bg-white/[0.03]"
            >
              <Mail size={16} />
              {t.hero.cta_contact}
            </a>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: GITHUB_URL, icon: Github, label: 'GitHub' },
                { href: LINKEDIN_URL, icon: Linkedin, label: 'LinkedIn' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...fade(0.8)}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 text-sm text-muted-foreground"
          >
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-subtle" />
              {t.hero.location}
            </span>
            <span className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">{t.hero.currently}</span>
              <span className="text-foreground">{t.hero.currently_at}</span>
            </span>
          </motion.div>
        </div>

        <EvalCard />
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="relative mx-auto mb-8 mt-14 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-subtle transition-colors hover:text-foreground"
      >
        {t.hero.scroll}
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  )
}
