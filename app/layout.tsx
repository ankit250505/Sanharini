import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono, IBM_Plex_Sans } from 'next/font/google'
import { Courier_Prime } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _courierPrime = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"] });
const _ibmPlexSans = IBM_Plex_Sans({ weight: ["300", "400", "500", "600"], subsets: ["latin"] });

const title = 'Sanharini — Digital trust without giving up privacy'
const description = 'Sanharini is building privacy-conscious security infrastructure for India’s citizens, businesses and institutions. Built in Bharat. Built for Bharat.'
const images = [{ url: '/sanharini-share.png', width: 1200, height: 630, alt: 'Sanharini — Built in Bharat. Built for Bharat.' }]

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: 'Sanharini Private Limited' }],
  openGraph: { title, description, type: 'website', siteName: 'Sanharini', images },
  twitter: { card: 'summary_large_image', title, description, images },
  icons: {
    icon: '/sanharini.png',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
