import type { Metadata, Viewport } from 'next'
import { DM_Sans, DM_Serif_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { GrainOverlay } from '@/components/site/grain-overlay'
import { SmoothScroll } from '@/components/site/smooth-scroll'
import { RevealOffHome } from '@/components/site/loader/reveal-off-home'
import './globals.css'

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" })
const dmSerif = DM_Serif_Display({ weight: "400", subsets: ["latin"], variable: "--font-dm-serif" })

export const metadata: Metadata = {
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
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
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
