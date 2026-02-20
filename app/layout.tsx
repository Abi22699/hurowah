import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hyrowah Technologies',
  description: 'AI Water Intelligence Platform by Hyrowah Technologies. Real-time monitoring and tank management.',
  keywords: 'Hyrowah Technologies, TankPulse, water monitoring, AI, IoT, smart tank, water management',
  icons: {
    icon: '/images/Hyrowah_logo.png',
    shortcut: '/images/Hyrowah_logo.png',
    apple: '/images/Hyrowah_logo.png',
  },
  openGraph: {
    title: 'Hyrowah Technologies',
    description: 'AI Water Intelligence Platform by Hyrowah Technologies.',
    type: 'website',
    images: ['/images/Hyrowah_logo.png'],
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
