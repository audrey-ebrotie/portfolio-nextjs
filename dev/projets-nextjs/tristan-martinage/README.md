# Site de Tristan Martinage

Site vitrine d'un développeur web freelance, en **Next.js 16 + Payload CMS 3** (TypeScript, React 19).

Le site est **mis en ligne en version statique** (HTML/CSS/JS) sur l'hébergement **IONOS Basic** : on génère le dossier `out/` en local, puis on l'envoie par FTP. Il n'y a pas de serveur Node ni de base de données côté hébergement.

> **À retenir avant tout :** sur la version en ligne, le contenu (textes, projets, chiffres) est **écrit en dur dans le code**, dans `src/content/defaults.ts`. Pour changer un texte ou un projet du site, on modifie ce fichier puis on rebuild. L'interface `/admin` (Payload) existe pour une future version dynamique, mais **elle n'alimente pas encore le site en ligne**.

---

## Prérequis

| Outil | Version | Comment |
|---|---|---|
| **Node.js** | 22 (LTS) | `.nvmrc` est fourni → `nvm use` sélectionne la bonne version. Versions acceptées : `^22.23.5 \|\| ^24 \|\| >=26`. |
| **pnpm** | 9, 10 ou 11 | `corepack enable` (corepack est livré avec Node). |

---

## Installation (première fois)

```bash
nvm use                 # Node 22 (ou installer Node 22 manuellement)
corepack enable         # active pnpm
pnpm install            # dépendances
cp .env.example .env     # puis remplir les valeurs (voir plus bas)
```

---

## Modifier le contenu du site en ligne

Tout le contenu de la version statique vit dans **`src/content/defaults.ts`** :

- **Projets** : titre, catégorie, description, URL, image de couverture, technos (`stack`).
- **Textes** : nom, intro, services, compétences, bloc audit, chiffres, parcours.
- **Coordonnées** : e-mail, téléphone, LinkedIn, photo.

Les images (couvertures de projets, photo) se déposent dans `public/projects/` et `public/profil/`.

Après chaque modification → **rebuild + déploiement** (section ci-dessous).

### Prévisualiser en local

Pour voir exactement ce qui sera mis en ligne (contenu de `defaults.ts`) :

```bash
NEXT_PUBLIC_STATIC_SITE=1 pnpm dev    # http://localhost:3000
```

Ou bien générer le site statique et le servir :

```bash
pnpm build:static
npx serve out                          # ouvre le dossier out/ comme un hébergeur
```

---

## Déploiement (mise en ligne)

```bash
pnpm build:static                      # génère le dossier out/
```

Puis, avec **FileZilla** (SFTP IONOS) :

1. Se connecter à l'espace web IONOS.
2. Ouvrir le dossier du domaine : **`/Tristanmartinage.fr/`**.
3. Envoyer **tout le contenu de `out/`** dedans, en **écrasant** les fichiers existants.

Versionner au passage :

```bash
git add .
git commit -m "Mise à jour du contenu"
git push
```

> Astuce : si seul le CSS ou un texte a changé, on peut n'envoyer que les fichiers concernés de `out/`. Réenvoyer tout `out/` reste le plus sûr pour ne rien oublier.

Le build écrit aussi un fichier **`.htaccess`** dans `out/` (compression, cache, et redirection HTTP→HTTPS **désactivée** tant que le certificat SSL n'est pas actif).

---

## Le formulaire de contact (audit offert)

En version statique, il n'y a pas de serveur pour envoyer les e-mails : le formulaire passe par **[Web3Forms](https://web3forms.com)** (gratuit). La clé d'accès se met dans `.env` :

```
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=...
```

La clé est liée à l'adresse **contact@tristanmartinage.fr**, qui reçoit les demandes. Pour changer l'adresse de réception : recréer une clé sur Web3Forms avec la nouvelle adresse, puis remplacer la clé dans `.env` et rebuild.

---

## Variables d'environnement

Voir `.env.example`. Pour la **version statique en ligne**, seules comptent :

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Clé du formulaire d'audit (obligatoire). |
| `DATABASE_URL`, `PAYLOAD_SECRET` | Nécessaires uniquement pour lancer l'admin Payload en local (`pnpm dev` sans le mode statique). |

Les variables `SMTP_*` et `CONTACT_EMAIL` ne servent qu'à un déploiement **serveur Node** (non utilisé ici).

---

## Structure du projet

```
src/
  content/defaults.ts    ← CONTENU DU SITE EN LIGNE (textes, projets, chiffres)
  app/(frontend)/        page publique, styles.css, animations
  app/(payload)/         admin + API Payload (générés, ne pas modifier) — phase 2
  components/            SpeedStat (bloc animé 3 s), AuditFormWeb3 (formulaire statique), etc.
  lib/content.ts         lecture du contenu (bascule statique / base de données)
  collections/           Projects, AuditRequests, Media, Users (Payload, phase 2)
scripts/build-static.mjs génération de la version statique (out/)
public/                  images, favicon, og.jpg, robots.txt, sitemap.xml
```

---

## L'admin Payload (`/admin`) — pour plus tard

L'interface d'administration permettra, en **phase 2**, de modifier les textes et d'ajouter des projets sans toucher au code. Pour la lancer en local :

```bash
pnpm seed       # remplit la base SQLite (fichier tristan.db) avec le contenu de départ
pnpm dev        # http://localhost:3000/admin  → créer le compte admin
```

⚠️ Tant que le site est en statique, **ces modifications n'apparaissent pas en ligne** : seule l'édition de `src/content/defaults.ts` modifie le site publié.

---

## Les chiffres affichés et leurs sources

| Chiffre | Source |
|---|---|
| 53 % des visites mobiles abandonnées au-delà de 3 s | Google, *The Need for Mobile Speed*, 2016 |
| +32 % de risque de rebond de 1 à 3 s | Google / SOASTA, 2017 (Think with Google) |
| +8,4 % de conversions pour 0,1 s gagnée (retail) | Deloitte & 55 pour Google, *Milliseconds Make Millions*, 2020 |
| 2 ans et 1 mois de durée de vie moyenne (grandes marques) | Orbit Media (analyse de 50 sites via Internet Archive) |
| 22 % des refontes motivées par un design daté (1re raison) | Orbit Media |
| 50 ms pour juger l'apparence d'un site | Lindgaard et al., *Behaviour & Information Technology*, 2006 |

---

## En attente

- **HTTPS / SSL** : activer le certificat gratuit pour `tristanmartinage.fr` dans IONOS, puis décommenter les lignes de redirection HTTP→HTTPS dans le `.htaccess` généré.
- **Référencement** : soumettre le `sitemap.xml` dans Google Search Console ; créer une fiche Google Business pour le SEO local.
