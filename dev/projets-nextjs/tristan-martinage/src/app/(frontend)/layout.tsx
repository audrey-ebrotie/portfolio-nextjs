import React from 'react'
import type { Metadata } from 'next'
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
      <head>
        {/* Active les animations d'entrée seulement si JavaScript tourne (évite un contenu invisible). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
