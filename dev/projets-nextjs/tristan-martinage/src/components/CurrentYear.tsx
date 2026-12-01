'use client'

import { useEffect, useState } from 'react'

/**
 * Affiche l'année en cours. Rendue au moment du build, puis corrigée dans le navigateur :
 * même une version statique générée il y a longtemps affiche toujours la bonne année.
 */
export function CurrentYear({ initial, offset = 0 }: { initial: number; offset?: number }) {
  const [year, setYear] = useState(initial + offset)
  useEffect(() => {
    const id = requestAnimationFrame(() => setYear(new Date().getFullYear() + offset))
    return () => cancelAnimationFrame(id)
  }, [offset])
  return <>{year}</>
}
