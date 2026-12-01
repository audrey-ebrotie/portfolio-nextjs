'use client'

import { useState } from 'react'
import Image from 'next/image'

type Props = {
  src?: string | null
  alt: string
  title: string
  width?: number | null
  height?: number | null
}

/**
 * Affiche la capture du projet. Tant que le fichier image n'existe pas
 * (ex. /projects/ianwill.jpg pas encore ajouté), on retombe sur la
 * vignette colorée avec le nom du projet, sans image cassée.
 */
export function ProjectCover({ src, alt, title, width, height }: Props) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <span className="project__placeholder" aria-hidden="true">
        {title}
      </span>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 1600}
      height={height ?? 1000}
      sizes="(max-width: 760px) 100vw, 33vw"
      onError={() => setFailed(true)}
    />
  )
}
