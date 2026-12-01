'use client'

import { useEffect, useRef, useState } from 'react'

type Skill = { name: string; description?: string | null }

/**
 * Pastilles de technologies avec une bulle d'explication.
 * La bulle s'ouvre au survol, au focus clavier, ou au toucher sur mobile.
 */
export function SkillTags({ skills }: { skills: Skill[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const rootRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <ul className="ticker" aria-label="Technologies" ref={rootRef} data-reveal>
      {skills.map((s, i) => {
        if (!s.description) return <li key={s.name}>{s.name}</li>
        const id = `skill-tip-${i}`
        const isOpen = open === i
        return (
          <li key={s.name} className={`skill${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              aria-describedby={id}
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              {s.name}
            </button>
            <span role="tooltip" id={id} className="skill__tip">
              {s.description}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
