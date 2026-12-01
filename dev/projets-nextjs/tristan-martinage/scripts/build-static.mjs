/**
 * Génère la version statique du site dans le dossier out/,
 * prête à être envoyée par SFTP sur un hébergement mutualisé (IONOS Basic).
 *
 *   pnpm build:static
 *
 * Comment : on construit le site normalement (avec le contenu de la base locale),
 * on le démarre quelques secondes, on enregistre la page et ses fichiers, puis on l'arrête.
 * Pas d'admin ni de formulaire dans cette version : ils ont besoin d'un serveur Node.
 */
import { spawn, execSync } from 'node:child_process'
import { cp, mkdir, rm, writeFile, readdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const out = path.join(root, 'out')
const PORT = 3456
const base = `http://127.0.0.1:${PORT}`
const env = { ...process.env, NEXT_PUBLIC_STATIC_SITE: '1', NODE_OPTIONS: '--no-deprecation' }

const log = (m) => console.log(`→ ${m}`)

log('Construction du site (version statique)…')
execSync('pnpm exec next build', { cwd: root, env, stdio: 'inherit' })

log('Démarrage temporaire…')
const server = spawn('pnpm', ['exec', 'next', 'start', '-p', String(PORT), '-H', '127.0.0.1'], {
  cwd: root,
  env: { ...env, NODE_ENV: 'production' },
  stdio: 'ignore',
  detached: true,
})
const stop = () => {
  try {
    process.kill(-server.pid)
  } catch {}
}
process.on('exit', stop)

try {
  // Attente du serveur
  let html = ''
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(base + '/')
      if (r.ok) {
        html = await r.text()
        break
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 1000))
  }
  if (!html) throw new Error('Le site ne répond pas.')

  log('Écriture des fichiers dans out/…')
  await rm(out, { recursive: true, force: true })
  await mkdir(out, { recursive: true })
  await writeFile(path.join(out, 'index.html'), html)

  // Fichiers JS, CSS et polices de Next
  await cp(path.join(root, '.next/static'), path.join(out, '_next/static'), { recursive: true })
  if (existsSync(path.join(root, 'public')))
    await cp(path.join(root, 'public'), out, { recursive: true })

  // Favicon et icônes (générés par Next)
  const icons = new Set(['/favicon.ico'])
  for (const m of html.matchAll(/<link[^>]+rel="(?:icon|apple-touch-icon|shortcut icon)"[^>]*>/g)) {
    const href = m[0].match(/href="([^"]+)"/)?.[1]
    if (href?.startsWith('/')) icons.add(href.split('?')[0])
  }
  for (const icon of icons) {
    const r = await fetch(base + icon)
    if (r.ok) await writeFile(path.join(out, icon), Buffer.from(await r.arrayBuffer()))
  }

  // Images envoyées dans l'admin local (photo, captures des projets)
  if (existsSync(path.join(root, 'media'))) {
    await cp(path.join(root, 'media'), path.join(out, 'api/media/file'), { recursive: true })
  }

  // Configuration Apache (IONOS) : HTTPS forcé, cache long des fichiers de Next
  await writeFile(
    path.join(out, '.htaccess'),
    `# Généré par pnpm build:static
DirectoryIndex index.html
Options -Indexes

<IfModule mod_rewrite.c>
  RewriteEngine On
  # Toujours en HTTPS (à activer une fois le certificat SSL en place : retirer les # des 2 lignes)
  # RewriteCond %{HTTPS} off
  # RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  # www → sans www
  RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
  RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "^_next/static/">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType image/png "access plus 1 month"
  ExpiresByType image/svg+xml "access plus 1 month"
  ExpiresByType image/x-icon "access plus 1 month"
</IfModule>
`,
  )

  // Bilan
  let count = 0
  let size = 0
  const walk = async (d) => {
    for (const f of await readdir(d)) {
      const p = path.join(d, f)
      const s = await stat(p)
      if (s.isDirectory()) await walk(p)
      else {
        count++
        size += s.size
      }
    }
  }
  await walk(out)
  console.log(
    `✓ Version statique prête : out/ (${count} fichiers, ${(size / 1024 / 1024).toFixed(1)} Mo)`,
  )
} finally {
  stop()
}
process.exit(0)
