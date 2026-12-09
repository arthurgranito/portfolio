import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiLanggraph,
  SiLangchain,
  SiClaude,
  SiOpenjdk,
  SiSpringboot,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiPostgresql,
  SiSupabase,
  SiMongodb,
  SiDocker,
  SiPydantic,
  SiTailwindcss,
  SiNginx,
} from '@icons-pack/react-simple-icons'

const items = [
  { Icon: SiPython, name: 'Python' },
  { Icon: SiLanggraph, name: 'LangGraph' },
  { Icon: SiLangchain, name: 'LangChain' },
  { Icon: SiClaude, name: 'Claude API' },
  { Icon: SiDjango, name: 'Django' },
  { Icon: SiFastapi, name: 'FastAPI' },
  { Icon: SiPydantic, name: 'Pydantic' },
  { Icon: SiOpenjdk, name: 'Java 21' },
  { Icon: SiSpringboot, name: 'Spring Boot' },
  { Icon: SiReact, name: 'React' },
  { Icon: SiNextdotjs, name: 'Next.js' },
  { Icon: SiTypescript, name: 'TypeScript' },
  { Icon: SiTailwindcss, name: 'Tailwind' },
  { Icon: SiPostgresql, name: 'PostgreSQL' },
  { Icon: SiSupabase, name: 'Supabase' },
  { Icon: SiMongodb, name: 'MongoDB' },
  { Icon: SiDocker, name: 'Docker' },
  { Icon: SiNginx, name: 'nginx' },
]

export function TechMarquee() {
  return (
    <div className="relative border-y border-line bg-surface/40 py-6">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12 hover:[animation-play-state:paused]">
          {[...items, ...items].map(({ Icon, name }, i) => (
            <div
              key={i}
              aria-hidden={i >= items.length}
              className="flex shrink-0 items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon size={20} />
              <span className="whitespace-nowrap text-sm font-medium tracking-tight">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
