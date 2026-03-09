import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const playfairDisplay = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'Luxe Jewels | Premium Gold & Diamond Jewellery',
  description: 'Discover exquisite handcrafted gold jewellery, engagement rings, and designer pieces. Premium luxury jewellery collection. Free shipping & lifetime warranty.',
  generator: 'v0.app',
  keywords: 'gold jewellery, luxury jewellery, engagement rings, designer jewellery, handcrafted, diamond rings, pearl necklace, bracelet',
  authors: [{ name: 'Luxe Jewels' }],
  creator: 'Luxe Jewels',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  openGraph: {
    title: 'Luxe Jewels | Premium Gold & Diamond Jewellery',
    description: 'Discover exquisite handcrafted gold jewellery, engagement rings, and designer pieces.',
    type: 'website',
    locale: 'en_US',
    url: 'https://luxejewels.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxe Jewels | Premium Gold & Diamond Jewellery',
    description: 'Discover exquisite handcrafted gold jewellery, engagement rings, and designer pieces.',
  },
  verification: {
    google: 'verification-code-here',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#d1a855',
}

import { CartProvider } from '@/components/cart-provider'
import { CartDrawer } from '@/components/cart-drawer'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <CartProvider>
            {children}
            <CartDrawer />
          </CartProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
