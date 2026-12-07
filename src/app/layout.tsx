import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

const description =
  'Hassān Ali, DevSecOps engineer for cloud and Web3. I secure the CI/CD pipelines, signing keys and infrastructure that move money, on-chain and off: GitHub Actions, Terraform, AWS KMS, OPA, Kubernetes, Slither and Foundry.'

export const metadata: Metadata = {
  metadataBase: new URL('https://haxsen.github.io'),
  title: {
    default: 'Hassān Ali · DevSecOps Engineer · Cloud & Web3',
    template: '%s · Hassān Ali',
  },
  description,
  authors: [{ name: 'Hassān Ali', url: 'https://haxsen.github.io' }],
  keywords: [
    'DevSecOps engineer',
    'cloud security',
    'AWS security',
    'CI/CD security',
    'Web3 DevSecOps',
    'smart contract security',
    'Slither',
    'Mythril',
    'Foundry',
    'Terraform',
    'AWS KMS',
    'Ethereum node infrastructure',
    'Kubernetes',
    'site reliability engineer',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Hassān Ali',
    title: 'Hassān Ali · DevSecOps Engineer · Cloud & Web3',
    description,
    url: '/',
  },
  twitter: {
    card: 'summary',
    title: 'Hassān Ali · DevSecOps Engineer · Cloud & Web3',
    description,
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0d12',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <SiteNav />
        <div id="main">{children}</div>
        <SiteFooter />
      </body>
    </html>
  )
}
