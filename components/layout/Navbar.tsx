'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import type { Locale } from '@/lib/translations'

const sections = ['about', 'experience', 'projects', 'skills', 'contact'] as const

function LangToggle({
  locale,
  setLocale,
  className,
}: {
  locale: Locale
  setLocale: (l: Locale) => void
  className?: string
}) {
  return (
    <div className={cn('flex items-center rounded-full border border-line p-0.5 font-mono text-[11px]', className)}>
      {(['en', 'pt'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={cn(
            'rounded-full px-2.5 py-1 uppercase transition-colors',
            locale === l ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

export function Navbar() {
  const { t, locale, setLocale } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          className={cn(
            'flex w-full max-w-[1200px] items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 md:px-4',
            scrolled
              ? 'border-line bg-background/70 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl'
              : 'border-transparent bg-transparent',
          )}
        >
          <a href="#top" className="group flex items-center gap-2.5 pl-1" aria-label="Arthur Granito">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-line-strong bg-surface text-[13px] font-bold tracking-tight">
              AG
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              Arthur Granito
              <span className="text-accent">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {sections.slice(0, 4).map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-sm transition-colors',
                    active === id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.06]"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LangToggle locale={locale} setLocale={setLocale} className="hidden sm:flex" />
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              {t.nav.cta}
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
              aria-label={t.nav.menu}
            >
              <Menu size={16} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-background/95 px-6 pb-10 pt-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <LangToggle locale={locale} setLocale={setLocale} />
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line"
                aria-label={t.nav.close}
              >
                <X size={18} />
              </button>
            </div>
            <ul className="mt-16 flex flex-col gap-2">
              {sections.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-2 text-4xl font-semibold tracking-tight"
                  >
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    {t.nav[id]}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-auto flex items-center justify-center gap-2 rounded-full bg-accent py-4 font-medium text-accent-foreground"
            >
              {t.nav.cta} <ArrowUpRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
