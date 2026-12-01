'use client'

import { useState } from 'react'
import Image from 'next/image'

type Props = { src?: string | null; alt: string; initials: string }

/**
 * Photo de profil dans l'accueil. Si le fichier n'existe pas encore
 * (ex. /tristan.jpg pas déposé), on retombe sur le monogramme, sans image cassée.
 */
export function ProfilePhoto({ src, alt, initials }: Props) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return <span>{initials}</span>
  }

  return (
    <Image src={src} alt={alt} width={240} height={240} priority onError={() => setFailed(true)} />
  )
}
