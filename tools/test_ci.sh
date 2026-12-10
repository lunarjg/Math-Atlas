#!/usr/bin/env bash
# Run from any directory; all test data is synthetic.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="${ATLAS_TEST_RESULTS:-${RUNNER_TEMP:-/tmp}/atlas-test-results}"
mkdir -p "$OUT"
export SHOTS="$OUT/screenshots"
failed=0
run() {
  local label="$1"; shift
  echo "::group::$label"
  if "$@" 2>&1 | tee "$OUT/$label.log"; then
    echo "PASS $label"
  else
    echo "FAIL $label"
    failed=1
  fi
  echo "::endgroup::"
}
# Serve the static game on loopback for Chromium clipboard permissions.
python3 -m http.server 36340 --bind 127.0.0.1 --directory site >"$OUT/static-server.log" 2>&1 &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT
ready=0
for _ in $(seq 1 50); do
  if curl --silent --fail http://127.0.0.1:36340/index.html >/dev/null; then ready=1; break; fi
  sleep 0.2
done
if [[ "$ready" != 1 ]]; then echo "Static server failed to start"; exit 1; fi
run questions node site/tests/questions.test.cjs
run world node site/tests/world.test.cjs
run server node --test server/server.test.mjs
run site env ATLAS_TEST_URL=http://127.0.0.1:36340/index.html node site/tests/site.test.cjs
run loading node site/tests/loading.test.cjs
run settings node site/tests/settings.test.cjs
run friend-links node site/tests/friend-links.test.cjs
run accounts-public env ATLAS_REGISTRATION=public node site/tests/accounts.test.cjs
run accounts-invite env ATLAS_REGISTRATION=invite node site/tests/accounts.test.cjs
run offline node site/tests/offline.test.cjs
# Pick up new standalone tests instead of accidentally omitting them from CI.
for test in site/tests/*.test.cjs; do
  case "$test" in
    */questions.test.cjs|*/world.test.cjs|*/site.test.cjs|*/loading.test.cjs|*/settings.test.cjs|*/friend-links.test.cjs|*/accounts.test.cjs|*/offline.test.cjs) ;;
    *) run "$(basename "$test" .test.cjs)" node "$test" ;;
  esac
done
exit "$failed"
