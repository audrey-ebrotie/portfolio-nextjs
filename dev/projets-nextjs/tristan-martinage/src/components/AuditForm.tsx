'use client'

import { useActionState } from 'react'
import { requestAudit, type AuditState } from '@/app/(frontend)/actions'

const initial: AuditState = { status: 'idle' }

export function AuditForm() {
  const [state, action, pending] = useActionState(requestAudit, initial)

  if (state.status === 'success') {
    return (
      <div className="form-done" role="status">
        <p className="form-done__title">Demande envoyée.</p>
        <p>Je regarde votre site et je reviens vers vous par e-mail sous quelques jours.</p>
      </div>
    )
  }

  const f = state.fields ?? {}

  return (
    <form action={action} className="audit-form" noValidate>
      <div className="field">
        <label htmlFor="website">Adresse de votre site</label>
        <input
          id="website"
          name="website"
          type="text"
          inputMode="url"
          placeholder="monsite.fr"
          defaultValue={f.website}
          required
        />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">Nom</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            defaultValue={f.name}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={f.email}
            required
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">
          Ce qui vous gêne aujourd’hui <span className="optional">(facultatif)</span>
        </label>
        <textarea id="message" name="message" rows={3} defaultValue={f.message} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Ne pas remplir</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === 'error' && (
        <p className="form-error" role="alert">
          {state.message}
        </p>
      )}
      <button type="submit" className="btn btn--ink" disabled={pending}>
        {pending ? 'Envoi…' : 'Demander mon audit gratuit'}
      </button>
    </form>
  )
}
