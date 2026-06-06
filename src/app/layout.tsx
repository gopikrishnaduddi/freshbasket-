import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import { Providers } from '@/providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'FreshBasket — Fresh Groceries Delivered in Minutes',
    template: '%s | FreshBasket',
  },
  description:
    'Order fresh vegetables, fruits, groceries, dairy products, and more from FreshBasket. Get fast delivery right to your doorstep with the best prices and quality guaranteed.',
  keywords: [
    'fresh groceries',
    'online grocery',
    'vegetables',
    'fruits',
    'dairy',
    'delivery',
    'FreshBasket',
    'organic',
    'grocery delivery',
  ],
  authors: [{ name: 'FreshBasket' }],
  creator: 'FreshBasket',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'FreshBasket',
    title: 'FreshBasket — Fresh Groceries Delivered in Minutes',
    description:
      'Order fresh vegetables, fruits, groceries, dairy products, and more. Fast delivery with best prices.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FreshBasket - Fresh Groceries',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FreshBasket — Fresh Groceries Delivered in Minutes',
    description:
      'Order fresh vegetables, fruits, groceries, dairy products, and more. Fast delivery with best prices.',
    images: ['/images/og-image.png'],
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
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#22c55e' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a1a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
