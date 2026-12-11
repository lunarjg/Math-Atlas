# CI and Pages release gate

The workflow validates pull requests into development, all development pushes, and manual dispatches. Only development push/manual runs may publish. The publish job depends on validate and explicitly checks out the same github.sha. PR validation has read-only permissions. Existing Pages account origin and asset staging are unchanged.

Run locally with Node 24, Python 3.12 (SQLite with FTS5/trigram), curl, and Playwright 1.56.1 / its matched Chromium:

    npm install --prefix /tmp/atlas-ci --no-package-lock --ignore-scripts playwright@1.56.1
    export NODE_PATH=/tmp/atlas-ci/node_modules
    /tmp/atlas-ci/node_modules/.bin/playwright install chromium
    python3 tools/check_catalog.py
    bash tools/test_ci.sh

The catalog checker compares generated CSV/JSON/HTML/JS bytes and logical SQLite rows and schema, then restores the original generated files even on failure. Browser tests use loopback and synthetic data. The offline smoke test loads file:// with HTTP(S) blocked. Public and invite registration are tested separately. Test logs and site screenshots are uploaded for 14 days.

Dependency versions: Playwright is pinned exactly, Chromium is the revision installed by that version, and Node/Python are pinned to their release lines. No npm lockfile is introduced in this PR because the npm registry was unavailable to the author; exact lockfile integrity and actual runner validation remain follow-up verification. The workflow must pass on GitHub before merging. No real user records are used.
