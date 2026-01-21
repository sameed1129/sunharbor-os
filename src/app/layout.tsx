import '../styles/globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SunHarbor - Global Solar Intelligence & Monetization Platform',
  description: 'The world\'s most trusted solar decision platform. Professional-grade solar calculator, global renewable energy intelligence, and lead generation system.',
  keywords: ['solar calculator', 'renewable energy', 'solar panels', 'solar installation', 'solar quotes', 'solar ROI', 'solar savings', 'solar system sizing'],
  authors: [{ name: 'SunHarbor Team' }],
  creator: 'SunHarbor',
  publisher: 'SunHarbor',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://thesunharbor.com',
    siteName: 'SunHarbor',
    title: 'SunHarbor - Global Solar Intelligence & Monetization Platform',
    description: 'The world\'s most trusted solar decision platform. Professional-grade solar calculator, global renewable energy intelligence, and lead generation system.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SunHarbor - Global Solar Intelligence Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SunHarbor - Global Solar Intelligence & Monetization Platform',
    description: 'The world\'s most trusted solar decision platform. Professional-grade solar calculator, global renewable energy intelligence, and lead generation system.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}