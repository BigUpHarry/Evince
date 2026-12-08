import type { Metadata, Viewport } from 'next'
import { DM_Serif_Display, Hanken_Grotesk, Newsreader } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { GrainOverlay } from '@/components/site/grain-overlay'
import { SmoothScroll } from '@/components/site/smooth-scroll'
import { RevealOffHome } from '@/components/site/loader/reveal-off-home'
import { StructuredData } from '@/components/site/structured-data'
import { SITE_URL } from '@/lib/site'
import './globals.css'

// Headings: Newsreader (optical sizes, italics). Body: Hanken Grotesk. DM Serif Display is kept for the "Evince" wordmark only.
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-newsreader" })
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" })
const dmSerif = DM_Serif_Display({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-dm-serif" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Listing Films for NZ Real Estate | Evince',
  description:
    'Listing films and real estate video made from your listing photos. Live in 48 hours. No shoot.',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}
export const viewport: Viewport = {
  themeColor: '#f6f1e8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-NZ" className={`${newsreader.variable} ${hanken.variable} ${dmSerif.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <StructuredData />
        <noscript>
          <style>{".site-loader{display:none}"}</style>
        </noscript>
        <SmoothScroll>
          {children}
          <RevealOffHome />
        </SmoothScroll>
        <GrainOverlay />
        <Analytics />
      </body>
    </html>
  )
}
