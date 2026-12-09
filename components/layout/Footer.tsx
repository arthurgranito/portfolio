'use client'

import { ArrowUp } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-5 py-8 font-mono text-xs text-subtle sm:flex-row md:px-10">
        <p>
          © {new Date().getFullYear()} Arthur Granito · {t.contact.footer_credit}
        </p>
        <a href="#top" className="flex items-center gap-2 transition-colors hover:text-foreground">
          {t.contact.back_to_top}
          <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  )
}
