import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zidan Sharma — Visualizer',
  description:
    'Zidan Sharma is a Visualizer creating striking visuals, compositions and creative experiences that help brands, campaigns and ideas stand out.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#060b04',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-[#060b04] text-white">
      <body className="relative antialiased text-white font-sans selection:bg-[#b6f42c] selection:text-black">
        {/* Fixed GPU-composited ambient gradient backdrop (zero scroll repaint) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            backgroundColor: '#060b04',
            backgroundImage:
              'radial-gradient(ellipse 80% 50% at 15% 18%, rgba(182, 244, 44, 0.14), transparent 70%), radial-gradient(ellipse 75% 45% at 85% 52%, rgba(182, 244, 44, 0.1), transparent 70%), radial-gradient(ellipse 80% 50% at 15% 88%, rgba(182, 244, 44, 0.2), rgba(154, 218, 34, 0.07) 46%, transparent 72%)',
            transform: 'translateZ(0)',
          }}
        />
        <SmoothScroll>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </SmoothScroll>
      </body>
    </html>
  )
}
