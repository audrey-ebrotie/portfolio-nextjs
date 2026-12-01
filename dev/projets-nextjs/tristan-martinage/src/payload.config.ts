import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Projects } from './collections/Projects'
import { AuditRequests } from './collections/AuditRequests'
import { SiteContent } from './globals/SiteContent'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)

// Envoi d'e-mails via le serveur SMTP d'Ionos (ou tout autre fournisseur).
// Sans SMTP_HOST, Payload se contente d'écrire les e-mails dans la console.
const smtpPort = Number(process.env.SMTP_PORT || 587)
const email = process.env.SMTP_HOST
  ? nodemailerAdapter({
      defaultFromAddress: process.env.SMTP_USER || '',
      defaultFromName: 'Site Tristan Martinage',
      transportOptions: {
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: smtpPort === 465, // 465 = SSL direct ; 587 = STARTTLS
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      },
    })
  : undefined
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Tristan Martinage' },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Projects, AuditRequests, Media, Users],
  globals: [SiteContent],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
    },
    // Sur le serveur (PAYLOAD_PROD_MIGRATIONS=1), les migrations de src/migrations s'appliquent
    // toutes seules au démarrage. En local, Payload synchronise directement la base (mode « push »)
    // et on ne lance jamais de migration sur la base du Mac.
    prodMigrations: process.env.PAYLOAD_PROD_MIGRATIONS === '1' ? migrations : undefined,
  }),
  sharp,
  email,
  plugins: [],
})
