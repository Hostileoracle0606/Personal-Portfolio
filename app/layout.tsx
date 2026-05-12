import type { Metadata } from 'next'
import Script from 'next/script'
import '../styles/globals.css'
import Nav from '@/components/layout/Nav'
import SocialLinks from '@/components/ui/SocialLinks'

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var r=performance.getEntriesByType('navigation')[0];var reload=r&&r.type==='reload';var seen=sessionStorage.getItem('sv');if(seen&&!reload){document.documentElement.classList.add('intro-skip')}else{document.documentElement.setAttribute('data-intro-fresh','1')}}catch(e){}` }} />
      </head>
      <body>
        <Nav />
        <SocialLinks />
        {children}
        
        {/* Cloudflare Web Analytics */}
        <Script 
          defer 
          src="https://static.cloudflareinsights.com/beacon.min.js" 
          data-cf-beacon='{"token": "56063270c5884f129ddd32c6c257b074"}' 
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
