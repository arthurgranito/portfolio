'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { Chip, Reveal, Section, SectionHeader } from '@/components/shared/primitives'
import { useLanguage } from '@/context/LanguageContext'
import { projects, type Project } from '@/lib/projects'
import { cn } from '@/lib/utils'

/* ---------- Product mockups (pure CSS, no screenshots needed) ---------- */

function SeedashVisual() {
  const bars = [38, 52, 44, 70, 58, 82, 76, 94]
  return (
    <div className="relative grid h-full gap-3 p-5 sm:grid-cols-[1fr_1.35fr] md:p-7">
      {/* chat */}
      <div className="hidden flex-col gap-2.5 rounded-xl border border-white/10 bg-black/40 p-3 backdrop-blur sm:flex">
        <div className="max-w-[90%] self-end rounded-lg rounded-br-sm bg-white/10 px-2.5 py-1.5 text-[10px] leading-snug text-white/80">
          Quero ver vendas por loja e ticket médio do mês
        </div>
        <div className="max-w-[90%] rounded-lg rounded-bl-sm border border-accent/30 bg-accent/10 px-2.5 py-1.5 text-[10px] leading-snug text-accent">
          Gerando painel com 3 KPIs e 2 gráficos…
        </div>
        <div className="mt-auto flex gap-1">
          {['interview', 'catalog', 'sql', 'chart'].map((a, i) => (
            <motion.span
              key={a}
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.35 }}
              className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[8px] text-white/60"
            >
              {a}
            </motion.span>
          ))}
        </div>
      </div>
      {/* dashboard */}
      <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-black/40 p-3 backdrop-blur">
        <div className="grid grid-cols-3 gap-2">
          {[
            ['R$ 84k', '+12%'],
            ['R$ 63', '+4%'],
            ['1.3k', '+9%'],
          ].map(([v, d]) => (
            <div key={v} className="rounded-md bg-white/[0.04] p-2">
              <div className="text-[11px] font-semibold text-white">{v}</div>
              <div className="font-mono text-[8px] text-accent">{d}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-1.5 rounded-md bg-white/[0.03] p-2">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={cn('flex-1 rounded-sm', i === bars.length - 1 ? 'bg-accent' : 'bg-white/20')}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function DevToClientVisual() {
  const rows = [
    { name: 'Landing page v2', status: 'Approved', tone: 'accent' },
    { name: 'Checkout flow', status: 'In review', tone: 'violet' },
    { name: 'Admin dashboard', status: 'Changes requested', tone: 'muted' },
    { name: 'Mobile layout', status: 'Delivered', tone: 'muted' },
  ]
  return (
    <div className="flex h-full items-center justify-center p-5 md:p-7">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-white">Acme Studio · Deliverables</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[8px] text-white/70">JWT · Spring</span>
        </div>
        <div className="space-y-1.5">
          {rows.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex items-center justify-between rounded-md bg-white/[0.04] px-3 py-2"
            >
              <span className="text-[10px] text-white/80">{r.name}</span>
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 font-mono text-[8px]',
                  r.tone === 'accent' && 'bg-accent/15 text-accent',
                  r.tone === 'violet' && 'bg-violet/20 text-[#b6a6ff]',
                  r.tone === 'muted' && 'bg-white/10 text-white/60',
                )}
              >
                {r.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

const visuals: Record<Project['id'], { el: () => React.ReactElement; bg: string }> = {
  seedash: {
    el: SeedashVisual,
    bg: 'radial-gradient(circle at 20% 0%, rgba(198,255,61,0.22), transparent 55%), radial-gradient(circle at 100% 100%, rgba(124,92,255,0.35), transparent 55%), #0b0b10',
  },
  devtoclient: {
    el: DevToClientVisual,
    bg: 'radial-gradient(circle at 90% 0%, rgba(124,92,255,0.4), transparent 55%), radial-gradient(circle at 0% 100%, rgba(56,189,248,0.18), transparent 55%), #0b0b10',
  },
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { t } = useLanguage()
  const content = t.projects.items[project.id]
  const Visual = visuals[project.id].el
  const flip = index % 2 === 1

  return (
    <Reveal>
      <article className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <a
          href={project.homepage}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} — ${t.projects.view_demo}`}
          className={cn(
            'relative block aspect-[16/11] overflow-hidden rounded-2xl border border-line transition-all duration-500 group-hover:border-line-strong',
            flip && 'lg:order-2',
          )}
          style={{ background: visuals[project.id].bg }}
        >
          <div className="bg-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <Visual />
          </div>
          <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-foreground text-background opacity-0 transition-all duration-300 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </a>

        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-subtle">0{index + 1}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {t.projects.in_production}
            </span>
          </div>
          <h3 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">{project.name}</h3>
          <p className="mt-2 font-serif text-xl italic text-muted-foreground md:text-2xl">{content.tagline}</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">{content.description}</p>

          <ul className="mt-5 space-y-2.5">
            {content.bullets.map((b, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <a
              href={project.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
            >
              {t.projects.view_demo}
              <ArrowUpRight size={15} className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
            {project.repos.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-foreground/50 hover:text-foreground"
              >
                <Github size={15} />
                {project.repos.length > 1 ? r.label : t.projects.view_github}
              </a>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Projects() {
  const { t } = useLanguage()
  return (
    <Section id="projects">
      <SectionHeader index="03" label={t.projects.subtitle} title={t.projects.title} />
      <div className="space-y-24 md:space-y-32">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} />
        ))}
      </div>
    </Section>
  )
}
