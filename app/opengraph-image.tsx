import { ImageResponse } from 'next/og'

export const alt = 'Arthur Granito — AI Engineer & Full Stack Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#07070a',
          backgroundImage:
            'radial-gradient(circle at 85% 10%, rgba(124,92,255,0.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(198,255,61,0.18), transparent 40%)',
          color: '#ededf0',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#9a9aa6' }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#c6ff3d' }} />
          arthurgranito.com
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>Arthur Granito</div>
          <div style={{ fontSize: 44, marginTop: 24, color: '#c6ff3d' }}>AI Engineer & Full Stack Developer</div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 24, color: '#9a9aa6' }}>
          {['LangGraph', 'RAG', 'Python', 'Spring Boot', 'React'].map((s) => (
            <div
              key={s}
              style={{ padding: '10px 20px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 999 }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
