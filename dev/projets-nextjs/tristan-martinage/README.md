# Site de Tristan Martinage

Site vitrine en **Next.js 16 + Payload CMS 3**. Le CMS est intégré à l'application Next : un seul projet, un seul déploiement, et une interface d'administration sur `/admin`.

## Démarrer en local

```bash
pnpm install
cp .env.example .env        # puis changer PAYLOAD_SECRET
pnpm seed                   # remplit la base avec le contenu de départ
pnpm dev                    # http://localhost:3000
```

Ouvrez ensuite http://localhost:3000/admin pour créer le compte administrateur.

## Ce qui se modifie depuis /admin

| Où | Quoi |
|---|---|
| **Projets** | Ajouter, retirer, réordonner les réalisations. Une capture (format paysage) remplace la vignette colorée. |
| **Textes du site** | Onglets Général (nom, e-mail, LinkedIn, photo), Accueil (titre, intro, services, compétences), Audit offert, Chiffres, Parcours. |
| **Demandes d'audit** | Les demandes envoyées par le formulaire, avec un statut (nouvelle, en cours, envoyée). |

Chaque modification régénère la page d'accueil immédiatement (hooks `revalidateHome`). Sinon, la page se régénère au plus toutes les 10 minutes. L'année du copyright se met donc à jour toute seule.

## Structure

```
src/
  app/(frontend)/      page publique, styles, server action du formulaire
  app/(payload)/       admin et API Payload (générés, ne pas modifier)
  collections/         Projects, AuditRequests, Media, Users
  globals/SiteContent  tous les textes éditables
  components/          SpeedStat (bloc animé des 3 secondes), AuditForm
  content/defaults.ts  contenu de départ (seed + secours si la base est vide)
  lib/content.ts       lecture du contenu (getSiteContent, getProjects)
```

## Les chiffres et leurs sources

| Chiffre | Source |
|---|---|
| 53 % des visites mobiles abandonnées au-delà de 3 s | Google, *The Need for Mobile Speed*, 2016 |
| +32 % de risque de rebond de 1 à 3 s | Google / SOASTA, 2017 (Think with Google) |
| +8,4 % de conversions pour 0,1 s gagnée (retail) | Deloitte et 55 pour Google, *Milliseconds Make Millions*, 2020 |
| 2 ans et 1 mois de durée de vie moyenne (grandes marques) | Orbit Media, analyse de 50 sites via Internet Archive |
| 22 % des refontes motivées par un design daté (1re raison) | Orbit Media |
| 50 ms pour juger l'apparence d'un site | Lindgaard et al., *Behaviour & Information Technology*, 2006 |

À noter : Orbit Media mesure aussi **6 ans et 4 mois** pour ses propres clients (PME). Le chiffre de 2 ans concerne de grandes marques du marketing, et le texte du site le précise.

## Mise en production

- **Base de données** : SQLite convient pour un serveur classique (VPS, Railway, Fly.io avec volume). Sur **Vercel**, le disque n'est pas persistant : passer à Postgres (`pnpm add @payloadcms/db-postgres`, puis `postgresAdapter` dans `payload.config.ts`, avec Neon ou Supabase).
- **Images** : sur Vercel, ajouter `@payloadcms/storage-vercel-blob` (ou S3) pour stocker les uploads.
- **E-mail de notification** : renseigner `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` et `CONTACT_EMAIL` dans `.env` (voir `.env.example`, préréglé pour Ionos : `smtp.ionos.fr`, port 587). L'e-mail part de la boîte `SMTP_USER` ; « Répondre » écrit directement au visiteur. Si l'envoi échoue, la demande reste visible dans l'admin et l'erreur est écrite dans les logs du serveur.
- Après le premier déploiement avec Postgres : `pnpm payload migrate:create` puis `pnpm payload migrate`.

## À compléter

- Photo de Tristan (Textes du site > Général).
- Captures des projets, URLs manquantes. Les noms et descriptions de départ ont été repris des captures de l'ancien site : à vérifier, en particulier « Unholy ».
- Adresse LinkedIn exacte.
