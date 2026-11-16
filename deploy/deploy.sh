#!/usr/bin/env bash
# Run on the server as the deploy user, from /var/www/insightbuzz:  bash deploy/deploy.sh
# Pulls the latest code, installs exact dependencies, builds, and restarts the site.
set -euo pipefail

cd /var/www/insightbuzz
git pull --ff-only
npm ci
npm run build
sudo systemctl restart insightbuzz
sleep 3
curl -fsS -o /dev/null -w "Site responded with HTTP %{http_code}\n" http://127.0.0.1:3000/
