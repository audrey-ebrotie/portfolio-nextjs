#!/usr/bin/env bash
# Met le site à jour sur le serveur avec la dernière version poussée sur GitHub.
# Usage (sur le serveur, dans le dossier du projet) : ./deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."

echo "→ Sauvegarde avant mise à jour"
./deploy/backup.sh

echo "→ Récupération du code"
git pull --ff-only

echo "→ Installation des dépendances"
pnpm install --frozen-lockfile

echo "→ Mise à jour de la structure de la base (migrations)"
pnpm migrate:prod

echo "→ Construction du site"
pnpm build

echo "→ Redémarrage"
pm2 reload ecosystem.config.cjs --update-env

echo "✓ Site à jour"
