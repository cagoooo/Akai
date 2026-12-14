#!/usr/bin/env bash
# Run only inside the loopback-only test namespace, against the synthetic build.
set -euo pipefail
lhci="${1:?local LHCI executable required}"
if [[ ! -x "$lhci" ]]; then echo 'Missing preinstalled LHCI' >&2; exit 1; fi
chrome="$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)"
if [[ -z "$chrome" ]]; then echo 'Missing Chrome' >&2; exit 1; fi
npx vite preview --outDir ../.synthetic-artifact/public --host 127.0.0.1 --port 4181 --strictPort > /tmp/akai-synthetic-preview.log 2>&1 &
pid=$!
trap 'kill "$pid" 2>/dev/null || true; wait "$pid" 2>/dev/null || true' EXIT
ready=0
for _ in $(seq 1 60); do
  if node -e "fetch('http://127.0.0.1:4181/Akai/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"; then ready=1; break; fi
  sleep 1
done
if [[ "$ready" != 1 ]]; then echo 'Synthetic preview unavailable' >&2; exit 1; fi
"$lhci" collect --no-lighthouserc --chromePath="$chrome" --numberOfRuns=3 \
  --settings.chromeFlags='--no-sandbox' --settings.budgetPath=./budget.json \
  --url=http://127.0.0.1:4181/Akai/ \
  --url=http://127.0.0.1:4181/Akai/tool/81/ \
  --url=http://127.0.0.1:4181/Akai/blog/cockpit-81-info-tech-class

# Filesystem target writes a local manifest and reports only; no network upload.
"$lhci" upload --no-lighthouserc --target=filesystem --outputDir=.lighthouseci
