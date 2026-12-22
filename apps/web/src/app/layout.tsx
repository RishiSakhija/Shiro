import type { Metadata, Viewport } from 'next'
import { CartProvider } from '@/context/CartContext'
import { Header } from '@/components/storefront/Header'
import { CartDrawer } from '@/components/storefront/CartDrawer'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shiro Toys - Premium Toys for Kids',
  description: 'Discover premium toys for children of all ages. Educational, creative, and fun toys delivered to your door.',
  keywords: ['toys', 'kids toys', 'educational toys', 'board games', 'puzzles', 'soft toys'],
  authors: [{ name: 'Shiro' }],
  creator: 'Shiro',
  publisher: 'Shiro',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://shiro.toys',
    siteName: 'Shiro Toys',
    title: 'Shiro Toys - Premium Toys for Kids',
    description: 'Discover premium toys for children of all ages.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shiro Toys',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shiro Toys',
    description: 'Premium toys for kids',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: '#6d28d9',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-shiro-offwhite-50 font-sans antialiased">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  )
}