import React from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/figtree'
import './styles.css'

const SITE_URL = 'https://tristanmartinage.fr'
const TITLE = 'Tristan Martinage · Développeur web freelance à Lille'
const DESCRIPTION =
  'Création, maintenance et optimisation de sites web à Lille. Sites rapides et sur mesure pour indépendants, créatifs et PME. Audit de votre site offert.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'développeur web freelance',
    'développeur web Lille',
    'création de site internet Lille',
    'refonte de site',
    'Next.js',
    'WordPress',
    'Symfony',
    'audit de site gratuit',
  ],
  authors: [{ name: 'Tristan Martinage', url: SITE_URL }],
  creator: 'Tristan Martinage',
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Tristan Martinage',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Tristan Martinage, développeur web freelance à Lille',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        {/* Active les animations d'entrée seulement si JavaScript tourne (évite un
            contenu invisible sans JS). Exécuté avant l'affichage, donc sans clignotement. */}
        <Script id="enable-js" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js')`}
        </Script>
        {children}
      </body>
    </html>
  )
}
