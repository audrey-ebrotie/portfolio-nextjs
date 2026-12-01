import { MailIcon } from './Icons'

type Props = { email: string; phone?: string | null }

const mailSubject = encodeURIComponent("Demande d'audit gratuit")
const mailBody = encodeURIComponent(
  "Bonjour Tristan,\n\nJe souhaite un audit gratuit de mon site.\n\nAdresse du site : \nCe qui me gêne aujourd'hui : \n\nMerci !",
)

/** Contact direct (e-mail + téléphone), à la place du formulaire dans la version statique. */
export function ContactCard({ email, phone }: Props) {
  const tel = phone ? `+33${phone.replace(/\D/g, '').replace(/^0/, '')}` : null
  return (
    <div className="contact-card">
      <p className="contact-card__title">Demandez votre audit</p>
      <p className="contact-card__intro">
        Envoyez-moi l’adresse de votre site par e-mail, ou appelez-moi pour en parler directement.
      </p>
      <div className="contact-card__actions">
        <a
          className="contact-link"
          href={`mailto:${email}?subject=${mailSubject}&body=${mailBody}`}
        >
          <span className="contact-link__icon" aria-hidden="true">
            <MailIcon size={22} />
          </span>
          <span>
            <span className="contact-link__label">Par e-mail</span>
            <span className="contact-link__value">{email}</span>
          </span>
        </a>
        {phone && tel && (
          <a className="contact-link" href={`tel:${tel}`}>
            <span className="contact-link__icon" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
            </span>
            <span>
              <span className="contact-link__label">Par téléphone</span>
              <span className="contact-link__value">{phone}</span>
            </span>
          </a>
        )}
      </div>
    </div>
  )
}
