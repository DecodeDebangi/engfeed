import { ImageResponse } from 'next/og';
import { loadSources } from '@/lib/sources';

export const alt = 'EngFeed: engineering posts from company engineering blogs, with the marketing filtered out';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The preview card shown when the site is shared on LinkedIn, X, Slack or WhatsApp
export default function OpengraphImage() {
  const blogCount = loadSources().length;
  const names = ['Netflix', 'Meta', 'Cloudflare', 'Stripe', 'GitHub', 'Anthropic'];

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: '#f5f3ef', color: '#020617', fontFamily: 'Georgia, serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ width: 88, height: 88, borderRadius: 22, background: '#020617', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -1 }}>EngFeed</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.15, letterSpacing: -1 }}>
            {`Engineering posts from ${blogCount} company blogs.`}
          </div>
          <div style={{ fontSize: 34, color: '#475569', lineHeight: 1.35 }}>
            An LLM hides the announcements, hiring and marketing posts.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 26, color: '#78350f' }}>
          <div style={{ display: 'flex', whiteSpace: 'nowrap' }}>{`${names.join(' · ')} and more`}</div>
          <div style={{ display: 'flex', whiteSpace: 'nowrap', color: '#475569' }}>Free · no account</div>
        </div>
      </div>
    ),
    size
  );
}
