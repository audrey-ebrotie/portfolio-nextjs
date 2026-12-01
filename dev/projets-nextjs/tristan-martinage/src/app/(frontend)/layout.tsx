import React from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/figtree'
import './styles.css'

export const metadata: Metadata = {
  title: 'Tristan Martinage · Développeur web freelance à Lille',
  description:
    'Création, maintenance et optimisation de sites web à Lille. Sites rapides et sur mesure pour indépendants, créatifs et PME. Audit de votre site offert.',
  openGraph: {
    title: 'Tristan Martinage · Développeur web freelance à Lille',
    description: 'Sites rapides et sur mesure. Audit de votre site offert.',
    locale: 'fr_FR',
    type: 'website',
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
