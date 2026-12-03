import { ImageResponse } from 'next/og'

import { SITE } from '@/constants/Site'

export const alt = `${SITE.name}, ${SITE.role}`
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
          backgroundColor: '#0e0e0e',
          backgroundImage: 'radial-gradient(rgba(229,229,229,0.2) 2px, transparent 2px)',
          backgroundSize: '36px 36px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            backgroundColor: '#ff9f29',
            color: '#000',
            fontSize: 30,
            padding: '10px 28px',
            fontFamily: 'monospace',
          }}
        >
          <span>[ portfolio.exe ]</span>
          <span>_ [] X</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, padding: '0 80px' }}>
          <div style={{ fontSize: 30, color: '#4fbf7a', fontFamily: 'monospace' }}>C:\PATRICK&gt; RUN PORTFOLIO</div>
          <div style={{ fontSize: 44, color: '#ede7dd', marginTop: 24 }}>Hello. My name is</div>
          <div
            style={{
              fontSize: 124,
              fontWeight: 800,
              color: '#ff9f29',
              lineHeight: 1.05,
              marginTop: 8,
              textShadow: '0 0 24px rgba(255,159,41,0.45)',
            }}
          >
            {SITE.name}
          </div>
          <div style={{ display: 'flex', marginTop: 40 }}>
            <div
              style={{
                backgroundColor: '#1a4d2e',
                color: '#fff',
                fontSize: 50,
                fontStyle: 'italic',
                padding: '16px 28px',
                boxShadow: '8px 8px 0 #ff9f29',
              }}
            >
              {SITE.role}
            </div>
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 3px, rgba(0,0,0,0.18) 3px, rgba(0,0,0,0.18) 4px)',
          }}
        />
      </div>
    ),
    size,
  )
}
