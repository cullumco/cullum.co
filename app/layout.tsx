import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, DM_Mono, Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { siteMeta } from '@/data/content';
import { pageMetadata } from '@/data/brand';
import wordmark from '@/public/images/cullum-and-co-wordmark.png';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: '700',
  display: 'swap',
  variable: '--font-barlow-condensed',
});
const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-dm-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.url),
  ...pageMetadata({
    title: 'Cullum & Co - Scott Cullum, Creative Technology for Agencies',
    description: siteMeta.tagline,
    path: '',
  }),
};

export const viewport: Viewport = { themeColor: '#F6F0DE' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteMeta.url}/#practice`,
        name: siteMeta.name,
        url: siteMeta.url,
        description: siteMeta.tagline,
        email: siteMeta.email,
        logo: `${siteMeta.url}/images/cullum-and-co-wordmark.png`,
        member: { '@id': `${siteMeta.url}/about#scott-cullum` },
      },
      {
        '@type': 'Person',
        '@id': `${siteMeta.url}/about#scott-cullum`,
        name: 'Scott Cullum',
        url: `${siteMeta.url}/about`,
        jobTitle: 'Creative Technologist',
        sameAs: [siteMeta.social.linkedin],
        knowsAbout: [
          'Creative Technology',
          'Interaction Design',
          'Prototyping',
          'Front-end Development',
          'Graphic Design',
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${barlowCondensed.variable} ${dmMono.variable}`}>
      <head>
        <link rel="preload" as="image" href={wordmark.src} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
