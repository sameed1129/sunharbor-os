import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SunHarbor - The World\'s Most Advanced Renewable Energy Intelligence Platform',
  description: 'Democratize accurate solar & renewable energy intelligence for homeowners, installers, EPCs, investors, and governments.',
  keywords: ['solar energy', 'renewable energy', 'solar calculator', 'solar installation', 'energy efficiency', 'solar panels', 'inverters', 'battery storage'],
  authors: [{ name: 'SunHarbor Team' }],
  creator: 'SunHarbor',
  publisher: 'SunHarbor',
  openGraph: {
    title: 'SunHarbor - The World\'s Most Advanced Renewable Energy Intelligence Platform',
    description: 'Democratize accurate solar & renewable energy intelligence for homeowners, installers, EPCs, investors, and governments.',
    url: 'https://sunharbor.energy',
    siteName: 'SunHarbor',
    images: [
      {
        url: 'https://sunharbor.energy/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SunHarbor - Renewable Energy Intelligence Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SunHarbor - The World\'s Most Advanced Renewable Energy Intelligence Platform',
    description: 'Democratize accurate solar & renewable energy intelligence for homeowners, installers, EPCs, investors, and governments.',
    images: ['https://sunharbor.energy/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}