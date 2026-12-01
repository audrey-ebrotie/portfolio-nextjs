import { getProjects, getSiteContent } from '@/lib/content'
import { SpeedStat } from '@/components/SpeedStat'
import { AuditForm } from '@/components/AuditForm'
import { LinkedInIcon, MailIcon } from '@/components/Icons'
import { RevealOnScroll } from '@/components/RevealOnScroll'
import { BackToTop } from '@/components/BackToTop'
import { MobileMenu } from '@/components/MobileMenu'
import { SkillTags } from '@/components/SkillTags'
import { ProjectCover } from '@/components/ProjectCover'
import { ProfilePhoto } from '@/components/ProfilePhoto'
import { AuditFormWeb3 } from '@/components/AuditFormWeb3'
import { CurrentYear } from '@/components/CurrentYear'

// Version statique : pas de formulaire (il demande un serveur Node), contact direct à la place.
const STATIC_SITE = process.env.NEXT_PUBLIC_STATIC_SITE === '1'
import type { Stat } from '@/content/defaults'

// Régénérée au plus toutes les 10 minutes, et tout de suite après une modification dans /admin.
export const revalidate = 600

// Texte sombre sur les vignettes claires, clair sur les foncées.
function inkOn(hex: string) {
  const n = parseInt(hex.replace('#', '').padEnd(6, '0').slice(0, 6), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#15123a' : '#ffffff'
}

// Couleurs des cases « services », dans l'ordre.
const TILE_TONES = ['mint', 'sun', 'lilac']

function Source({ stat }: { stat: Pick<Stat, 'source' | 'sourceUrl'> }) {
  return (
    <p className="source">
      Source :{' '}
      {stat.sourceUrl ? (
        <a href={stat.sourceUrl} target="_blank" rel="noopener noreferrer">
          {stat.source}
        </a>
      ) : (
        stat.source
      )}
    </p>
  )
}

export default async function HomePage() {
  const [c, projects] = await Promise.all([getSiteContent(), getProjects()])
  const year = new Date().getFullYear()
  const initials = c.name
    .split(' ')
    .map((w) => w[0])
    .join('')
  const tel = c.phone ? `+33${c.phone.replace(/\D/g, '').replace(/^0/, '')}` : undefined

  // Données structurées : aide les moteurs de recherche à comprendre qui est Tristan,
  // son métier et sa zone (référencement local).
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: c.name,
    description: c.role,
    url: 'https://tristanmartinage.fr',
    email: `mailto:${c.email}`,
    ...(tel ? { telephone: tel } : {}),
    areaServed: 'Lille, Hauts-de-France',
    address: { '@type': 'PostalAddress', addressLocality: 'Lille', addressCountry: 'FR' },
    knowsAbout: ['Next.js', 'React', 'WordPress', 'Symfony', 'SEO', 'performance web'],
    ...(c.linkedin ? { sameAs: [c.linkedin] } : {}),
    founder: { '@type': 'Person', name: c.name, jobTitle: 'Développeur web freelance' },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>

      <header className="topbar">
        <a href="#" className="topbar__logo" aria-label={`${c.name}, retour en haut`}>
          <span aria-hidden="true">{initials}</span>
          {c.name}
        </a>
        <nav aria-label="Navigation principale">
          <a href="#services">Services</a>
          <a href="#projets">Projets</a>
          <a href="#parcours">Parcours</a>
          <span className="topbar__icons">
            <a
              href={`mailto:${c.email}`}
              className="icon-btn"
              aria-label={`Écrire à ${c.email}`}
              title={c.email}
            >
              <MailIcon />
            </a>
            {c.linkedin && (
              <a
                href={c.linkedin}
                className="icon-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil LinkedIn (nouvel onglet)"
                title="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            )}
          </span>
          <a href="#audit" className="topbar__cta">
            Audit offert
          </a>
        </nav>
        <MobileMenu email={c.email} linkedin={c.linkedin} />
      </header>

      <main id="contenu">
        {/* ---------- Accueil ---------- */}
        <section className="hero">
          <div className="hero__text" data-reveal="left">
            <p className="hero__role">{c.role}</p>
            <h1>{c.heroTitle}</h1>
            <p className="hero__intro">{c.heroIntro}</p>
            <div className="hero__actions">
              <a className="btn btn--sun" href="#audit">
                Faire auditer mon site
              </a>
              <a className="btn btn--line" href="#projets">
                Voir les réalisations
              </a>
            </div>
          </div>

          <div
            className="collage"
            aria-hidden="true"
            data-reveal="right"
            style={{ ['--d' as string]: 1 }}
          >
            <div className="collage__window">
              <div className="collage__bar">
                <i />
                <i />
                <i />
                <span>votre-site.fr</span>
              </div>
              <div className="collage__scores">
                <div className="ring ring--main">
                  <span>100</span>
                </div>
                <p className="collage__caption">Performance</p>
                <ul className="collage__minis">
                  <li>
                    <b>100</b> SEO
                  </li>
                  <li>
                    <b>100</b> Bonnes pratiques
                  </li>
                  <li>
                    <b>98</b> Accessibilité
                  </li>
                </ul>
              </div>
            </div>
            <div className="collage__face">
              <ProfilePhoto src={c.photo?.url} alt={c.name} initials={initials} />
            </div>
            <a href="#audit" className="bubble" tabIndex={-1}>
              Audit de votre site offert !
            </a>
          </div>
        </section>

        <SkillTags skills={c.skills} />

        {/* ---------- Vitesse ---------- */}
        <section
          className="panel panel--lilac speed-panel"
          aria-labelledby="vitesse-titre"
          data-reveal
        >
          <div className="speed-panel__head">
            <h2 id="vitesse-titre">
              3 secondes. C’est le temps qu’il faut pour perdre un visiteur sur deux.
            </h2>
            <p>
              Faites défiler jusqu’ici et regardez : chaque point est quelqu’un qui ouvre votre site
              sur son téléphone.
            </p>
          </div>
          <SpeedStat
            percent={c.speed.percent}
            seconds={c.speed.seconds}
            label={c.speed.label}
            source={c.speed.source}
            sourceUrl={c.speed.sourceUrl}
          />
          <dl className="facts">
            {c.speedSecondary.map((s) => (
              <div key={s.value}>
                <dt>{s.value}</dt>
                <dd>
                  {s.label}
                  <Source stat={s} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="section">
          <h2 className="section__title" data-reveal>
            Ce que je fais pour vous
          </h2>
          <div className="bento">
            {c.services.map((s, i) => (
              <article
                key={s.title}
                className={`tile tile--${TILE_TONES[i % TILE_TONES.length]}`}
                data-reveal
                style={{ ['--d' as string]: i }}
              >
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
            <a
              href="#audit"
              className="tile tile--coral tile--link"
              data-reveal
              style={{ ['--d' as string]: c.services.length }}
            >
              <h3>Audit offert</h3>
              <p>
                Vitesse, référencement, sécurité, mobile : je passe votre site en revue et je vous
                dis quoi corriger en priorité.
              </p>
              <span className="tile__go">Demander mon audit</span>
            </a>
          </div>
        </section>

        {/* ---------- Projets ---------- */}
        <section id="projets" className="section">
          <h2 className="section__title" data-reveal>
            Derniers projets
          </h2>
          <ul className="projects">
            {projects.map((p, i) => (
              <li
                key={p.id}
                className={`project${p.url ? ' project--link' : ''}`}
                data-reveal
                style={{ ['--d' as string]: i % 3 }}
              >
                <div
                  className="project__visual"
                  style={{
                    ['--tint' as string]: p.color,
                    ['--tint-ink' as string]: inkOn(p.color),
                  }}
                >
                  <ProjectCover
                    src={p.cover?.url}
                    alt={p.cover?.alt || `Aperçu du site ${p.title}`}
                    title={p.title}
                    width={p.cover?.width}
                    height={p.cover?.height}
                  />
                  {p.url && (
                    <span className="project__visit" aria-hidden="true">
                      Voir le site
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </span>
                  )}
                </div>
                <div className="project__body">
                  <p className="project__cat">{p.category}</p>
                  <h3>
                    {p.url ? (
                      // Le ::after de ce lien couvre toute la carte : elle devient cliquable.
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project__link"
                      >
                        {p.title}
                        <span className="sr-only"> (ouvre le site dans un nouvel onglet)</span>
                      </a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <p>{p.excerpt}</p>
                  {p.stack.length > 0 && (
                    <ul className="project__stack">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Obsolescence ---------- */}
        <section className="panel panel--sun age" aria-labelledby="age-titre" data-reveal>
          <div className="age__main">
            <h2 id="age-titre">Un site prend des rides plus vite qu’on ne le croit.</h2>
            <p className="age__value">{c.ageing.value}</p>
            <p className="age__label">{c.ageing.label}</p>
            <Source stat={c.ageing} />
          </div>
          <div className="age__sticker" aria-hidden="true">
            <span className="age__old">
              © <CurrentYear initial={year} offset={-4} />
            </span>
            <span className="age__new">
              © <CurrentYear initial={year} />
            </span>
            <p>Un pied de page bloqué sur une vieille année, ça se remarque.</p>
          </div>
          <dl className="facts facts--ink">
            {c.ageingSecondary.map((s) => (
              <div key={s.value}>
                <dt>{s.value}</dt>
                <dd>
                  {s.label}
                  <Source stat={s} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------- Audit ---------- */}
        <section
          id="audit"
          className="panel panel--mint audit"
          aria-labelledby="audit-titre"
          data-reveal
        >
          <div className="audit__text">
            <p className="audit__badge">Gratuit, sans engagement</p>
            <h2 id="audit-titre">{c.audit.title}</h2>
            <p className="audit__intro">{c.audit.intro}</p>
            <ul className="checklist" aria-label="Ce que je vérifie">
              {c.audit.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="audit__form">{STATIC_SITE ? <AuditFormWeb3 /> : <AuditForm />}</div>
        </section>

        {/* ---------- Pourquoi / Parcours ---------- */}
        <section id="parcours" className="section parcours">
          <div>
            <div data-reveal>
              <h2 className="section__title">Pourquoi un freelance ?</h2>
              <div className="why">
                {c.whyFreelance.map((w) => (
                  <div key={w.title}>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            className="panel panel--paper parcours__cv"
            data-reveal
            style={{ ['--d' as string]: 1 }}
          >
            <h2>Parcours</h2>
            <ol className="timeline">
              {c.experiences.map((e) => (
                <li key={`${e.company}-${e.period}`}>
                  <p className="timeline__period">{e.period}</p>
                  <h3>
                    {e.role}, <span>{e.company}</span>
                  </h3>
                  {e.text && <p>{e.text}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="footer" data-reveal>
        <p className="footer__title">Un projet, une question ?</p>
        <div className="footer__contact">
          <a className="footer__mail" href={`mailto:${c.email}`}>
            <MailIcon size={28} />
            {c.email}
          </a>
          {c.linkedin && (
            <a
              className="footer__social"
              href={c.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Profil LinkedIn de Tristan Martinage (nouvel onglet)"
            >
              <LinkedInIcon size={20} />
            </a>
          )}
        </div>
        <div className="footer__meta">
          <p>
            © <CurrentYear initial={year} /> {c.name},{' '}
            {c.role.charAt(0).toLowerCase() + c.role.slice(1)}
          </p>
        </div>
      </footer>
      <BackToTop />
      <RevealOnScroll />
    </>
  )
}
