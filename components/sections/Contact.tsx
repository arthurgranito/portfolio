'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react'
import { Reveal } from '@/components/shared/primitives'
import { useLanguage } from '@/context/LanguageContext'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/site'

export function Contact() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_100%,black,transparent)]" />
        <div className="absolute bottom-[-30%] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.12] blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 text-center md:px-10">
        <Reveal>
          <div className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-accent">06</span>
            <span className="h-px w-8 bg-line-strong" />
            <span>{t.contact.subtitle}</span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-8 max-w-5xl text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            <span className="text-gradient">{t.contact.title}</span>{' '}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">{t.contact.title_accent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.contact.text}</p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mx-auto mt-12 flex max-w-xl flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-medium text-accent-foreground shadow-[0_0_60px_-10px_rgba(198,255,61,0.6)] transition-transform hover:scale-[1.03]"
            >
              {EMAIL}
              <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-4 text-sm text-muted-foreground transition-colors hover:border-foreground/50 hover:text-foreground"
            >
              {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
              {copied ? t.contact.copied : t.contact.copy_email}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-8 flex items-center justify-center gap-2">
            {[
              { href: GITHUB_URL, icon: Github, label: 'GitHub' },
              { href: LINKEDIN_URL, icon: Linkedin, label: 'LinkedIn' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
              >
                <Icon size={16} />
                {label}
              </a>
            ))}
          </div>
          <p className="mt-6 font-mono text-xs text-subtle">{t.contact.response}</p>
        </Reveal>
      </div>
    </section>
  )
}
