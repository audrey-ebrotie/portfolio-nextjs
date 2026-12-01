'use server'

import { getPayload } from 'payload'
import config from '@payload-config'

export type AuditState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  fields?: Record<string, string>
}

const escapeHtml = (v: string) =>
  v.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  )

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export async function requestAudit(_prev: AuditState, formData: FormData): Promise<AuditState> {
  // Champ piège invisible : les robots le remplissent, les humains non.
  if (String(formData.get('company') ?? '').trim()) return { status: 'success' }

  const name = String(formData.get('name') ?? '')
    .replace(/[\r\n<>"]/g, ' ')
    .trim()
    .slice(0, 120)
  const email = String(formData.get('email') ?? '').trim()
  let website = String(formData.get('website') ?? '').trim()
  const message = String(formData.get('message') ?? '')
    .trim()
    .slice(0, 2000)
  const fields = { name, email, website, message }

  if (!name || !email || !website) {
    return {
      status: 'error',
      message: 'Indiquez votre nom, votre e-mail et l’adresse du site.',
      fields,
    }
  }
  if (!isEmail(email))
    return { status: 'error', message: 'Cette adresse e-mail n’est pas valide.', fields }
  if (!/^https?:\/\//i.test(website)) website = `https://${website}`
  try {
    new URL(website)
  } catch {
    return {
      status: 'error',
      message: 'Cette adresse de site n’est pas valide (ex. monsite.fr).',
      fields,
    }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({ collection: 'audit-requests', data: { name, email, website, message } })
    // Notification à Tristan. « Répondre » dans sa messagerie écrira directement au visiteur.
    // Si l'envoi échoue, la demande reste enregistrée dans /admin : on ne bloque pas le visiteur.
    try {
      await payload.sendEmail({
        to: process.env.CONTACT_EMAIL || 'contact@tristanmartinage.fr',
        replyTo: `${name} <${email}>`,
        subject: `Nouvelle demande d'audit : ${website}`,
        text: [
          `Nouvelle demande d'audit depuis le site.`,
          ``,
          `Nom : ${name}`,
          `E-mail : ${email}`,
          `Site : ${website}`,
          ``,
          `Message :`,
          message || '(aucun)',
          ``,
          `Répondez directement à cet e-mail pour écrire à ${name}.`,
        ].join('\n'),
        html: `
          <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#15123a">
            <h2 style="margin:0 0 16px">Nouvelle demande d'audit</h2>
            <p style="margin:0"><strong>Nom :</strong> ${escapeHtml(name)}</p>
            <p style="margin:0"><strong>E-mail :</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
            <p style="margin:0 0 16px"><strong>Site :</strong> <a href="${escapeHtml(website)}">${escapeHtml(website)}</a></p>
            <p style="margin:0"><strong>Message :</strong></p>
            <p style="margin:0 0 16px;white-space:pre-wrap">${escapeHtml(message) || '<em>(aucun)</em>'}</p>
            <p style="margin:0;color:#586174;font-size:13px">Répondez directement à cet e-mail pour écrire à ${escapeHtml(name)}. La demande est aussi dans l'admin du site.</p>
          </div>`,
      })
    } catch (err) {
      payload.logger.error({ err, msg: "Échec de l'envoi de l'e-mail de demande d'audit" })
    }
    return { status: 'success' }
  } catch {
    return {
      status: 'error',
      message:
        'La demande n’a pas pu être enregistrée. Écrivez-moi directement à contact@tristanmartinage.fr.',
      fields,
    }
  }
}
