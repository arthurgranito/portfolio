'use client'

import { useRef, type ReactNode, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeader({
  index,
  label,
  title,
  className,
}: {
  index: string
  label: string
  title: string
  className?: string
}) {
  return (
    <div className={cn('mb-14 md:mb-20', className)}>
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line-strong" />
          <span>{label}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl">
          {title}
        </h2>
      </Reveal>
    </div>
  )
}

export function Section({
  id,
  children,
  className,
}: {
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn('relative py-24 md:py-36', className)}>
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">{children}</div>
    </section>
  )
}

/** Card whose glow follows the pointer. */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        'spotlight rounded-2xl border border-line bg-surface/80 transition-colors duration-300 hover:border-line-strong',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-line bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-muted-foreground',
        className,
      )}
    >
      {children}
    </span>
  )
}
