import type { Metadata, Viewport } from 'next'
import { Geist, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'
import { SITE_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/site'

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
  display: 'swap',
})

const instrument = Instrument_Serif({
  variable: '--font-instrument',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
})

const title = 'Arthur Granito — AI Engineer & Full Stack Developer'
const description =
  'AI Engineer & Full Stack Developer shipping production systems with Python, LangGraph, RAG, Django/FastAPI, React and Next.js. Took a text-to-SQL assistant from 35% to 99% accuracy. Open to hybrid and remote roles.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s — Arthur Granito' },
  description,
  keywords: [
    'Arthur Granito',
    'AI Engineer',
    'Full Stack Developer',
    'Desenvolvedor Full Stack',
    'Engenheiro de IA',
    'LLM',
    'RAG',
    'LangGraph',
    'Text-to-SQL',
    'Python',
    'Django',
    'FastAPI',
    'Java',
    'Spring Boot',
    'React',
    'TypeScript',
  ],
  authors: [{ name: 'Arthur Granito', url: SITE_URL }],
  creator: 'Arthur Granito',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    siteName: 'Arthur Granito',
    title,
    description,
    locale: 'en_US',
    alternateLocale: ['pt_BR'],
  },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#07070a',
  colorScheme: 'dark',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Arthur Granito',
  url: SITE_URL,
  email: `mailto:${EMAIL}`,
  jobTitle: 'AI Engineer & Full Stack Developer',
  worksFor: { '@type': 'Organization', name: 'WSB Advisors' },
  address: { '@type': 'PostalAddress', addressLocality: 'Rio de Janeiro', addressCountry: 'BR' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'UNIFESO' },
  knowsAbout: ['Artificial Intelligence', 'LLM', 'RAG', 'LangGraph', 'Human-in-the-loop', 'Python', 'Django', 'FastAPI', 'React', 'Next.js', 'PostgreSQL'],
  sameAs: [GITHUB_URL, LINKEDIN_URL],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
