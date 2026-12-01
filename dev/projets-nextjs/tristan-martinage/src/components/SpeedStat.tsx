'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

type Props = {
  percent: number
  seconds: number
  label: string
  source: string
  sourceUrl?: string | null
}

const DOTS = 100

/**
 * Une fausse fenêtre de navigateur charge « votre site » pendant `seconds` vraies secondes.
 * Pendant ce temps, `percent` visiteurs sur 100 s'en vont.
 */
export function SpeedStat({ percent, seconds, label, source, sourceUrl }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const raf = useRef<number | null>(null)
  const [t, setT] = useState(0)
  const [started, setStarted] = useState(false)

  // Ordre de départ pseudo-aléatoire mais stable (37 est premier avec 100).
  const leaveAt = useMemo(() => {
    const order = Array.from({ length: DOTS }, (_, i) => (i * 37 + 11) % DOTS)
    const times = new Array<number>(DOTS).fill(Infinity)
    order.slice(0, percent).forEach((dot, k) => {
      times[dot] = seconds * (0.35 + 0.65 * Math.sqrt((k + 1) / percent))
    })
    return times
  }, [percent, seconds])

  const run = useCallback(() => {
    if (raf.current) cancelAnimationFrame(raf.current)
    const start = performance.now()
    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / 1000, seconds)
      setT(elapsed)
      if (elapsed < seconds) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }, [seconds])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = requestAnimationFrame(() => {
        setT(seconds)
        setStarted(true)
      })
      return () => cancelAnimationFrame(id)
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          run()
          io.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [run, seconds])

  const done = started && t >= seconds
  const stayed = DOTS - leaveAt.filter((x) => x <= t).length

  return (
    <div className="speed" ref={ref}>
      <div className="browser" aria-hidden="true">
        <div className="browser__bar">
          <span className="browser__lights">
            <i />
            <i />
            <i />
          </span>
          <span className="browser__url">votre-site.fr</span>
          <span className="browser__clock">{t.toFixed(1).replace('.', ',')} s</span>
        </div>
        <div className="browser__progress">
          <span style={{ transform: `scaleX(${t / seconds})` }} />
        </div>
        <div className="browser__body">
          <p className="browser__status">
            <span>{done ? 'Page chargée' : 'Chargement…'}</span>
            <strong>
              {stayed} visiteur{stayed > 1 ? 's' : ''} sur 100
            </strong>
          </p>
          <ul className="crowd">
            {leaveAt.map((at, i) => (
              <li key={i} className={at <= t ? 'is-gone' : undefined} />
            ))}
          </ul>
        </div>
      </div>

      <div className="speed__result">
        <p className={`speed__figure${done ? ' is-in' : ''}`}>{percent} %</p>
        <p className="speed__label">{label}</p>
        <p className="source">
          Source :{' '}
          {sourceUrl ? (
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
              {source}
            </a>
          ) : (
            source
          )}
        </p>
        <button type="button" className="speed__replay" onClick={run} disabled={!done}>
          Recharger la page
        </button>
      </div>
    </div>
  )
}
