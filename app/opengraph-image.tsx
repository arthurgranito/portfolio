import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Arthur Granito — AI Engineer & Full Stack Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'assets/og-photo.jpg'))
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 72px',
          background: '#07070a',
          backgroundImage:
            'radial-gradient(circle at 85% 10%, rgba(124,92,255,0.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(198,255,61,0.18), transparent 40%)',
          color: '#ededf0',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', height: 486, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#9a9aa6' }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: '#c6ff3d' }} />
            arthurgranito.com
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Arthur Granito</div>
            <div style={{ fontSize: 38, marginTop: 22, color: '#c6ff3d' }}>AI Engineer & Full Stack Developer</div>
          </div>
          <div style={{ display: 'flex', gap: 12, fontSize: 22, color: '#9a9aa6' }}>
            {['LangGraph', 'RAG', 'Python', 'Spring Boot'].map((s) => (
              <div
                key={s}
                style={{ padding: '8px 18px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 999 }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            width: 400,
            height: 486,
            borderRadius: 28,
            overflow: 'hidden',
            border: '2px solid rgba(255,255,255,0.18)',
            boxShadow: '0 30px 80px rgba(124,92,255,0.35)',
          }}
        >
          <img src={photoSrc} alt="" width={486} height={486} style={{ width: 486, height: 486, marginLeft: -43 }} />
        </div>
      </div>
    ),
    size,
  )
}
