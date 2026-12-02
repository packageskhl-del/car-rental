import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Analytics, { GTMHead, GTMNoScript } from '@/components/Analytics';
import { site } from '@/config/site';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const title = 'Kashmir Car Rental | Best Taxi Service in Srinagar';
const description =
  'Kashmir car rental with professional local drivers. Private taxis for Srinagar airport transfers, Gulmarg, Pahalgam and Sonamarg. Send an enquiry for a free quote.';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  keywords: [
    'Kashmir car rental',
    'car rental in Srinagar',
    'Kashmir taxi service',
    'Srinagar airport taxi',
    'Innova rental in Kashmir',
    'Kashmir car rental with driver',
  ],
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    title,
    description,
    locale: 'en_IN',
    images: [{ url: '/images/download.webp', width: 1600, height: 900, alt: 'Kashmir valley with a river and snow-capped mountains' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/download.webp'],
  },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180' },
  },
};

export const viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={sans.variable}>
      <head>
        <GTMHead />
      </head>
      <body>
        <GTMNoScript />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
