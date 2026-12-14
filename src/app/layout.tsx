import type { Metadata } from 'next';
import './globals.css';
import { siteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  openGraph: {
    type: 'website',
    siteName: 'EngFeed',
    title: 'EngFeed: engineering posts from top company blogs',
    description:
      'Engineering posts from company engineering blogs, with announcements, hiring and marketing posts filtered out.',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EngFeed: engineering posts from top company blogs',
    description:
      'Engineering posts from company engineering blogs, with announcements, hiring and marketing posts filtered out.',
  },
  alternates: {
    types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'EngFeed: engineering posts' }] },
  },
  title: 'EngFeed - Top Engineering Blogs Aggregator & Reader Dashboard',
  description:
    'EngFeed is a reader for top engineering blogs including Netflix, Meta, Cloudflare, Stripe, Airbnb, GitHub, OpenAI, Anthropic and Vercel.',
  keywords: [
    'engineering blogs',
    'tech blogs',
    'software engineering',
    'system design',
    'distributed systems',
    'AI engineering',
    'backend architecture',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0b0f19] text-slate-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
