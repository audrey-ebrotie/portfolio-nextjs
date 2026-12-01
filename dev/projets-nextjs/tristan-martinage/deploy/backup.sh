#!/usr/bin/env bash
# Sauvegarde la base de données et les images dans ~/sauvegardes (garde 14 jours).
# Lancé automatiquement chaque nuit par cron (voir le guide) et avant chaque déploiement.
set -euo pipefail
cd "$(dirname "$0")/.."

DEST="$HOME/sauvegardes"
STAMP="$(date +%Y-%m-%d_%H%M)"
mkdir -p "$DEST"

# Copie cohérente de la base SQLite, même si le site tourne
if [ -f tristan.db ]; then
  if command -v sqlite3 >/dev/null; then
    sqlite3 tristan.db ".backup '$DEST/tristan_$STAMP.db'"
  else
    cp tristan.db "$DEST/tristan_$STAMP.db"
  fi
fi

# Images envoyées dans l'admin
if [ -d media ]; then
  tar -czf "$DEST/media_$STAMP.tar.gz" media
fi

# Ménage : on garde 14 jours
find "$DEST" -type f -mtime +14 -delete

echo "Sauvegarde OK → $DEST ($STAMP)"
