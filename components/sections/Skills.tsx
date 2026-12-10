'use client'

import { Brain, Server, Layout, Database, Languages } from 'lucide-react'
import { Reveal, Section, SectionHeader, SpotlightCard } from '@/components/shared/primitives'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

const skillCategories = [
  {
    title: 'AI & LLMs',
    icon: Brain,
    span: 'md:col-span-2',
    skills: ['LangGraph', 'LangChain', 'RAG', 'Text-to-SQL', 'Multi-agent systems', 'Structured output', 'Human-in-the-loop', 'LLM evals', 'pgvector', 'Embeddings', 'Ollama', 'OpenAI API', 'Claude API', 'Gemini API'],
  },
  {
    title: 'Backend',
    icon: Server,
    span: '',
    skills: ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'Celery', 'SQLAlchemy', 'Pydantic', 'Pytest'],
  },
  {
    title: 'Frontend & Mobile',
    icon: Layout,
    span: '',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'React Native'],
  },
  {
    title: 'Data & Infra',
    icon: Database,
    span: 'md:col-span-2',
    skills: ['PostgreSQL', 'Supabase', 'MongoDB', 'Oracle', 'Google Sheets/Drive API', 'Docker', 'Git', 'GitHub Actions', 'AWS', 'Vercel', 'nginx'],
  },
  {
    title: 'Languages',
    icon: Languages,
    span: 'md:col-span-3',
    skills: ['Portuguese · Native', 'English · Advanced'],
  },
]

export function Skills() {
  const { t } = useLanguage()

  return (
    <Section id="skills">
      <SectionHeader index="04" label={t.skills.subtitle} title={t.skills.title} />

      <div className="grid gap-3 md:grid-cols-3">
        {skillCategories.map((cat, i) => {
          const Icon = cat.icon
          return (
            <Reveal key={cat.title} delay={i * 0.06} className={cn(cat.span)}>
              <SpotlightCard className="h-full p-6 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white/[0.03]">
                    <Icon size={16} className={i === 0 ? 'text-accent' : 'text-muted-foreground'} />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight">{cat.title}</h3>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-line bg-white/[0.02] px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-line-strong hover:text-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
