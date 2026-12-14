#!/usr/bin/env bash
# Candidate only: every child process inherits a loopback-only network namespace.
set -euo pipefail
if [[ "$(uname -s)" != Linux ]]; then echo 'Linux network namespaces required' >&2; exit 1; fi
if [[ "${1:-}" != '--inside' ]]; then
  exec sudo --preserve-env=PATH,HOME,GITHUB_ACTIONS,CI unshare --net -- bash "$0" --inside "$@"
fi
shift
ip link set lo up
if [[ "$(ip -o link show | wc -l)" != 1 ]] || ! ip -o link show | grep -qE '^[0-9]+: lo:'; then echo 'Unexpected network interface' >&2; exit 1; fi
if ip -4 route show default | grep -q . || ip -6 route show default | grep -q .; then echo 'Unexpected default route' >&2; exit 1; fi
# Keep only build necessities; do not pass Firebase, proxy, cloud or CI tokens.
exec env -i HOME="$HOME" PATH="$PATH" CI="${CI:-true}" GITHUB_ACTIONS="${GITHUB_ACTIONS:-true}" \
  VITE_FIREBASE_API_KEY=synthetic VITE_FIREBASE_AUTH_DOMAIN=example.invalid \
  VITE_FIREBASE_PROJECT_ID=synthetic VITE_FIREBASE_STORAGE_BUCKET=example.invalid \
  VITE_FIREBASE_MESSAGING_SENDER_ID=000000 VITE_FIREBASE_APP_ID=synthetic \
  VITE_GA_MEASUREMENT_ID=G-SYNTHETIC "$@"
