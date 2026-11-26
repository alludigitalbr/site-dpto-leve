import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import { SiteAnalytics } from '@/components/landing/SiteAnalytics'
import { SITE_URL } from '@/components/landing/links'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

// Cloudflare Web Analytics: sem cookies, por isso carrega para todos. Só em
// produção, para previews e o ambiente local não entrarem na contagem.
const CF_BEACON_TOKEN = process.env.VERCEL_ENV === 'production' ? '50724b9749cb4fb4a65f371796aaec5c' : ''

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Departamento Leve',
}

export const viewport: Viewport = {
  themeColor: '#10233a',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
        {/* Rastreamento e aviso de cookies em todas as páginas */}
        <SiteAnalytics />
        {CF_BEACON_TOKEN && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="afterInteractive"
            data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
          />
        )}
      </body>
    </html>
  )
}
