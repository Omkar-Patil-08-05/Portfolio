import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
export const alt = 'Omkar Patil - Computer Science Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
 
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0a0a0a',
          color: '#ffffff',
          fontFamily: 'sans-serif',
          border: '1px solid #1a1a1a',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h1 style={{ fontSize: 72, fontWeight: 700, margin: '0 0 20px 0', letterSpacing: '-0.02em' }}>
            Omkar Patil
          </h1>
          <p style={{ fontSize: 36, color: '#a3a3a3', margin: 0, fontWeight: 500 }}>
            Computer Science Engineer
          </p>
        </div>
      </div>
    ),
    { ...size }
  )
}
