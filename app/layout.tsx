import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TankPulse — AI Water Intelligence Platform',
  description: 'Real-time AI-powered water monitoring and tank management. Know your water levels before they become problems.',
  keywords: 'TankPulse, water monitoring, AI, IoT, smart tank, water management',
  openGraph: {
    title: 'TankPulse — AI Water Intelligence Platform',
    description: 'Real-time AI-powered water monitoring and tank management.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
