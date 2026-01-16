import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sanwaria PP LLP - Reliable Pipe & Water Storage Solutions',
  description: 'Trusted supplier of high-quality pipes, water tanks, and plumbing solutions for residential, commercial, and infrastructure projects in India.',
  keywords: 'PVC pipes, CPVC pipes, UPVC pipes, water tanks, plumbing solutions, pipe fittings, infrastructure supplies, India',
  authors: [{ name: 'Sanwaria PP LLP' }],
  openGraph: {
    title: 'Sanwaria PP LLP - Reliable Pipe & Water Storage Solutions',
    description: 'Trusted supplier of high-quality pipes, water tanks, and plumbing solutions',
    type: 'website',
    locale: 'en_IN',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
