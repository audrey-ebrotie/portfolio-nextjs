'use client'

import { useState } from 'react'

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ''
const ENDPOINT = 'https://api.web3forms.com/submit'

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

type Status = 'idle' | 'sending' | 'success' | 'error'

/**
 * Formulaire d'audit pour la version statique (sans serveur).
 * L'envoi passe par Web3Forms : la demande arrive par e-mail chez Tristan,
 * et « Répondre » écrit directement au visiteur (champ email = reply-to).
 * La clé Web3Forms est fournie via NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY au build.
 */
export function AuditFormWeb3() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  if (status === 'success') {
    return (
      <div className="form-done" role="status">
        <p className="form-done__title">Demande envoyée.</p>
        <p>Je regarde votre site et je reviens vers vous par e-mail sous quelques jours.</p>
      </div>
    )
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Honeypot : une case cochée uniquement par les robots. Invisible, et jamais
    // remplie par le remplissage automatique du navigateur (contrairement à un champ texte).
    if ((form.elements.namedItem('botcheck') as HTMLInputElement | null)?.checked) {
      setStatus('success')
      return
    }

    const name = String(data.get('name') ?? '')
      .replace(/[\r\n<>"]/g, ' ')
      .trim()
      .slice(0, 120)
    const email = String(data.get('email') ?? '').trim()
    let website = String(data.get('website') ?? '').trim()
    const message = String(data.get('message') ?? '')
      .trim()
      .slice(0, 2000)

    if (!name || !email || !website) {
      setError('Indiquez votre nom, votre e-mail et l’adresse du site.')
      setStatus('error')
      return
    }
    if (!isEmail(email)) {
      setError('Cette adresse e-mail n’est pas valide.')
      setStatus('error')
      return
    }
    if (!/^https?:\/\//i.test(website)) website = `https://${website}`

    if (!ACCESS_KEY) {
      setError(
        'Le formulaire n’est pas encore configuré. Écrivez-moi à contact@tristanmartinage.fr.',
      )
      setStatus('error')
      return
    }

    setStatus('sending')
    setError('')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Nouvelle demande d'audit : ${website}`,
          from_name: 'Site Tristan Martinage',
          name,
          email,
          website,
          message: message || '(aucun message)',
        }),
      })
      const json = await res.json()
      if (json.success) {
        setStatus('success')
        form.reset()
      } else {
        setError('L’envoi a échoué. Réessayez, ou écrivez-moi à contact@tristanmartinage.fr.')
        setStatus('error')
      }
    } catch {
      setError(
        'L’envoi a échoué. Vérifiez votre connexion, ou écrivez-moi à contact@tristanmartinage.fr.',
      )
      setStatus('error')
    }
  }

  const sending = status === 'sending'

  return (
    <form onSubmit={onSubmit} className="audit-form" noValidate>
      <div className="field">
        <label htmlFor="website">Adresse de votre site</label>
        <input
          id="website"
          name="website"
          type="text"
          inputMode="url"
          placeholder="monsite.fr"
          required
        />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">Nom</label>
          <input id="name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">
          Ce qui vous gêne aujourd’hui <span className="optional">(facultatif)</span>
        </label>
        <textarea id="message" name="message" rows={3} />
      </div>
      <div className="hp" aria-hidden="true">
        <label>
          Ne pas cocher cette case
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {status === 'error' && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn--ink" disabled={sending}>
        {sending ? 'Envoi…' : 'Demander mon audit gratuit'}
      </button>
    </form>
  )
}
