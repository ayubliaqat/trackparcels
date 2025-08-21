import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ClientProviders from '@/components/ClientProviders' // ✅ Client-only wrapper

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'TrackParcel – Track Packages from All Couriers',
  description: 'Easily track packages from all courier companies in one place. Fast, reliable, and free tracking service.',
  openGraph: {
    title: 'TrackParcel – Track Packages from All Couriers',
    description: 'Easily track packages from all courier companies in one place. Fast, reliable, and free tracking service.',
    url: 'https://yourwebsite.com',
    siteName: 'TrackParcel',
    type: 'website',
    images: [
      {
        url: 'https://yourwebsite.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'TrackParcel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TrackParcel – Track Packages from All Couriers',
    description: 'Easily track packages from all courier companies in one place.',
    images: ['https://yourwebsite.com/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} font-sans bg-white text-brand-dark`}>
        <ClientProviders>
          <Header />
          <main className="max-w-6xl mx-auto px-6 py-8 min-h-screen">
            {children}
          </main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  )
}
