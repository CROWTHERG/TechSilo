import { ImageResponse } from 'next/og'

export const runtime = 'edge'

/**
 * Shared PNG fallback for social previews.
 * Social crawlers often do not support SVG Open Graph images.
 */
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          background: '#121212',
          color: '#ffffff',
          padding: '90px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 76, fontWeight: 800 }}>
          TechSilo
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 36,
            color: '#cbd5e1',
            marginTop: 22,
            lineHeight: 1.35,
          }}
        >
          Free Developer Tools & Tech Insights
        </div>
        <div
          style={{
            display: 'flex',
            width: 180,
            height: 8,
            borderRadius: 4,
            background: '#f97316',
            marginTop: 48,
          }}
        />
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
