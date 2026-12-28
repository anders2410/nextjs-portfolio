import type { Metadata } from 'next'
import { Geist, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' })

const description =
  'Principal Engineer in Aarhus, at Hakio, the planning platform built for fashion brands.'

export const metadata: Metadata = {
  metadataBase: new URL('https://anders-holt-portfolio.vercel.app'),
  title: 'Anders Holt Knudsen',
  description,
  openGraph: {
    title: 'Anders Holt Knudsen',
    description,
    images: [{ url: '/img/link-preview.png', width: 1200, height: 630, alt: 'Anders Holt Knudsen, Principal Engineer at Hakio' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
