import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media, Project, SiteContent } from '@/payload-types'
import {
  experiencesDefaults,
  projectsDefaults,
  siteDefaults,
  skillsDefaults,
  statsDefaults,
  type Stat,
} from '@/content/defaults'

export type ProjectCard = {
  id: string
  title: string
  category: string
  excerpt: string
  url?: string | null
  color: string
  stack: string[]
  cover?: { url: string; alt: string; width?: number | null; height?: number | null } | null
}

const media = (m: number | Media | null | undefined) =>
  m && typeof m === 'object' && m.url
    ? { url: m.url, alt: m.alt, width: m.width, height: m.height }
    : null

/** Tout le contenu éditable, avec repli sur les valeurs par défaut si la base est vide. */
export async function getSiteContent() {
  let doc: Partial<SiteContent> = {}
  try {
    const payload = await getPayload({ config })
    doc = await payload.findGlobal({ slug: 'site-content', depth: 1 })
  } catch {
    // base indisponible : on affiche le contenu par défaut
  }
  const list = <T>(v: T[] | null | undefined, fallback: T[]) => (v && v.length ? v : fallback)

  return {
    name: doc.name || siteDefaults.name,
    role: doc.role || siteDefaults.role,
    email: doc.email || siteDefaults.email,
    phone: doc.phone || siteDefaults.phone,
    linkedin: doc.linkedin || siteDefaults.linkedin,
    photo: media(doc.photo),
    heroTitle: doc.heroTitle || siteDefaults.heroTitle,
    heroIntro: doc.heroIntro || siteDefaults.heroIntro,
    services: list(doc.services, siteDefaults.services),
    whyFreelance: list(doc.whyFreelance, siteDefaults.whyFreelance),
    // Sans description saisie dans l'admin, on reprend celle par défaut (même nom).
    skills: doc.skills?.length
      ? doc.skills.map((s) => ({
          name: s.name,
          description:
            s.description || skillsDefaults.find((d) => d.name === s.name)?.description || null,
        }))
      : skillsDefaults,
    audit: {
      title: doc.audit?.title || siteDefaults.audit.title,
      intro: doc.audit?.intro || siteDefaults.audit.intro,
      points: doc.audit?.points?.length
        ? doc.audit.points.map((p) => p.text)
        : siteDefaults.audit.points,
    },
    speed: doc.speed?.percent ? doc.speed : statsDefaults.speed,
    speedSecondary: list<Stat>(doc.speedSecondary, statsDefaults.speedSecondary),
    ageing: (doc.ageing?.value ? doc.ageing : statsDefaults.ageing) as Stat,
    ageingSecondary: list<Stat>(doc.ageingSecondary, statsDefaults.ageingSecondary),
    experiences: list(doc.experiences, experiencesDefaults),
  }
}

export type Content = Awaited<ReturnType<typeof getSiteContent>>

export async function getProjects(): Promise<ProjectCard[]> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'projects',
      where: { published: { equals: true } },
      sort: 'order',
      depth: 1,
      limit: 24,
    })
    if (docs.length) {
      return docs.map((p: Project) => ({
        id: String(p.id),
        title: p.title,
        category: p.category,
        excerpt: p.excerpt,
        url: p.url,
        color: p.color || '#1F2A44',
        stack: p.stack?.map((s) => s.name) ?? [],
        cover: media(p.cover),
      }))
    }
  } catch {
    // repli plus bas
  }
  return projectsDefaults.map((p) => ({ ...p, id: p.slug, cover: null }))
}
