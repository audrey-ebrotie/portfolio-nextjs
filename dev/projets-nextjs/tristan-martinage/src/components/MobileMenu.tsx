'use client'

import { useEffect, useRef, useState } from 'react'
import { LinkedInIcon, MailIcon } from './Icons'

type Props = { email: string; linkedin?: string | null }

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#projets', label: 'Projets' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#audit', label: 'Audit offert' },
]

/** Menu burger, affiché uniquement sur mobile (voir styles.css). */
export function MobileMenu({ email, linkedin }: Props) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <div className="mobile-menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={`burger${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>

      <div id="menu-mobile" className={`mobile-menu__panel${open ? ' is-open' : ''}`} inert={!open}>
        <nav aria-label="Menu mobile">
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.href} style={{ ['--i' as string]: i }}>
                <a
                  href={l.href}
                  onClick={close}
                  className={l.href === '#audit' ? 'is-cta' : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__contact">
          <a href={`mailto:${email}`} onClick={close}>
            <MailIcon size={20} />
            {email}
          </a>
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" onClick={close}>
              <LinkedInIcon size={20} />
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
