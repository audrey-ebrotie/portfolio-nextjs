/**
 * Remplit Payload avec le contenu par défaut.
 * Usage : pnpm seed
 * Ne recrée pas les projets déjà présents (comparaison sur le slug).
 */
import { getPayload } from 'payload'
import config from './payload.config'
import { experiencesDefaults, projectsDefaults, siteDefaults, skillsDefaults, statsDefaults } from './content/defaults'

const payload = await getPayload({ config })

await payload.updateGlobal({
  slug: 'site-content',
  data: {
    name: siteDefaults.name,
    role: siteDefaults.role,
    email: siteDefaults.email,
    phone: siteDefaults.phone,
    linkedin: siteDefaults.linkedin,
    heroTitle: siteDefaults.heroTitle,
    heroIntro: siteDefaults.heroIntro,
    services: siteDefaults.services,
    whyFreelance: siteDefaults.whyFreelance,
    skills: skillsDefaults,
    audit: {
      title: siteDefaults.audit.title,
      intro: siteDefaults.audit.intro,
      points: siteDefaults.audit.points.map((text) => ({ text })),
    },
    speed: statsDefaults.speed,
    speedSecondary: statsDefaults.speedSecondary,
    ageing: statsDefaults.ageing,
    ageingSecondary: statsDefaults.ageingSecondary,
    experiences: experiencesDefaults,
  },
})
payload.logger.info('Textes du site : OK')

for (const [i, p] of projectsDefaults.entries()) {
  const existing = await payload.find({ collection: 'projects', where: { slug: { equals: p.slug } }, limit: 1 })
  if (existing.docs.length) continue
  await payload.create({
    collection: 'projects',
    data: {
      title: p.title,
      slug: p.slug,
      category: p.category,
      excerpt: p.excerpt,
      url: p.url || undefined,
      color: p.color,
      stack: p.stack.map((name) => ({ name })),
      order: (i + 1) * 10,
      published: true,
    },
  })
  payload.logger.info(`Projet créé : ${p.title}`)
}

const users = await payload.count({ collection: 'users' })
if (users.totalDocs === 0) {
  payload.logger.info('Aucun compte admin : créez-le en ouvrant /admin.')
}

process.exit(0)
