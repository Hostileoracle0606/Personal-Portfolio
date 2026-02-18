import type { Metadata } from 'next'
import '../styles/globals.css'
import Nav from '@/components/layout/Nav'

export const metadata: Metadata = {
  title: 'Trinab — I have questions',
  description: 'Builder. Researcher. Maker. Always asking questions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
  )
}
