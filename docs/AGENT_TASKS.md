# Math Atlas — 공동 개발 명세 / Agent implementation prompts

Updated: 2026-12-10. Owner: lunarjg. Base branch: development.
Baseline inspected: daf2fdbfcbeaf9ac9b441189efc33e20852c201b.
This document records the user's approved direction and ChatGPT's proposed implementation requirements. It is a queue of tasks, not evidence that any task is implemented. HANDOFF.md remains the implementation status log.

## Collaboration protocol (Codex / Claude Code / ChatGPT)
- Codex and Claude Code implement; ChatGPT assists with design, mathematical validation, independent review and debugging. Human owner decides scope.
- Before taking a task, fetch development, read HANDOFF.md and this document, check open PRs/branches and existing work. Record ownership and base SHA in the PR or handoff; do not implement a task another agent is actively implementing. Use independent branches/worktrees when parallel. Avoid unrelated refactors and destructive Git commands. Never overwrite other agents' work. Integrate in dependency order with review.
- Do not change existing progress IDs or delete saved XP; retain offline file:// operation, GitHub Pages, Node server, Korean/English settings, light/dark themes, mobile usability and synthetic-only tests. Keep generated catalog in sync with data/ and build.py; do not edit generated files alone.
- For each task report: scope, changed files, commit/PR, exact test commands and outcomes, remaining limitations, compatibility and migration decisions. Update HANDOFF.md with factual status; mark a task complete only after verification. No secrets, real accounts, private user data or raw downloaded cover files in git.
- Shared design rules below are the approved direction; concrete implementation proposals can be adjusted with explanation. Do not claim live features are deployed unless independently checked.

## Queue (execute in order where dependencies require it)

| ID | Priority | Task | Initial status |
|---|---|---|---|
| 01 | P0 | CI and deploy gate | Pending |
| 02 | P0 | Offline KaTeX | Pending |
| 03 | P0 | Reusable topic-based banks | Pending |
| 04 | P1 | Uniform 32×44 pixel covers | Pending |
| 05 | P1 | Shorter friend codes and links | Pending |
| 06 | P1 | Public account server | Pending |
| 07 | P1 | Progress sync and integrity | Design first |
| 08 | P1 | Shared library study mode | Planned |
| 09 | P1 | Academic progression | Planned |
| 10 | P1 | Advanced mathematics banks | Pending 02/03 |
| 11 | P2 | Combinatorics fields | Planned |
| 12 | P2 | Map performance | Planned |
| 13 | P3 | Mac/mobile integration | Long term |
| 14 | P1 | Conquest, bosses, equipment and economy | Design / prototype |

Tasks 02–05 may proceed in isolated worktrees after 01 is established; coordinate overlapping ui.js, tests and packaging changes. Public hosting and server-backed short links require owner-approved hosting; offline code compression does not.

## Task 01 — CI and deployment gate
Prompt: improve CI without adding game features.
1. Use Node 24 and Python; pin reproducible Playwright dependency (lockfile) and its Chromium version; install required browser dependencies.
2. Rebuild catalog from data/; verify generated output consistency, using semantic comparison for SQLite if byte-level comparison is not deterministic. Verify build failures block deployment.
3. Run site/tests/questions.test.cjs, world.test.cjs, site.test.cjs, loading.test.cjs, settings.test.cjs, friend-links.test.cjs, accounts.test.cjs (public and invite), and server/server.test.mjs. Discover newly added suites and include them; helper scripts are not necessarily standalone tests. Use documented test env and a supported localhost setup for browser permissions; separately preserve offline smoke checks.
4. Test PRs and relevant development pushes, including data/, build.py, server/, site/, tools/ and workflow/dependency changes. Gate Pages deployment on successful checks of the exact same commit, including manual dispatch; no untested artifact substitution. Preserve ATLAS_ACCOUNT_ORIGIN, relative asset URLs and cache busting. Use least privilege; do not expose secrets to untrusted PRs.
5. Retain logs and screenshots on failure; use synthetic fixtures. Do not weaken assertions to pass. Update HANDOFF.md with exact commands and CI run link.

## Task 02 — KaTeX and pixel-style mathematics
Prompt: implement locally bundled KaTeX for all quiz text, preserving the existing pixel aesthetic and offline support.
- Pin a reviewed KaTeX version; include JS, CSS, required fonts and licenses locally, no CDN or runtime network. Preserve classic script/file:// mode. Update Pages asset staging, cache busting, server static allowlist/MIME types, Docker and any standalone artifact packaging as necessary. Verify every font loads.
- Render inline \( ... \) and display \[ ... \] in question prompts, choices, correct answers, explanations and relevant chapter text. Render after dynamically building dialogs; avoid global reprocessing and user-generated names. Use text nodes for plain text, not innerHTML from data. Keep stable answer IDs or raw answer strings independent of rendered markup. Use trust:false, output:htmlAndMathml, sensible expansion/size limits, fresh macro scopes; production graceful fallback, CI strict parse checks with actionable source diagnostics. See https://katex.org/docs/options.html and https://katex.org/docs/autorender.html.
- Keep Galmuri for Korean/English prose, labels, buttons and headings. Do not globally replace KaTeX math fonts with Galmuri: glyph coverage and metrics are essential for fractions, integrals, matrices and scripts. Match color, sizing and surrounding pixel UI. Optional experimental pixel-math mode may rasterize a low-resolution visual layer with nearest-neighbor scaling, only if readable and with accessible MathML/text retained; not required for initial release and do not enable by default.
- Support long formulas on narrow screens without clipping, theme contrast, keyboard navigation and screen-reader semantics. Test fractions, matrices, sums, integrals, subscripts, set-builder notation, absolute values, quotient groups, Unicode Korean, invalid LaTeX and blocked HTML/link/image commands. Do not use blanket CSS font overrides. Test offline, Pages-style base paths and server.
- Current pipe-delimited template literals risk losing backslashes and splitting vertical bars. Use structured records or String.raw for transitional data; coordinate with Task 03. Do not bulk-convert existing banks without parity checks.

## Task 03 — Reusable question bank architecture
Prompt: use mathematical learning objectives rather than one bespoke bank per chapter. Existing challenge.js already supports multiple chapters sharing a named bank; preserve that behavior and extend it.
- Model stable topic IDs (e.g. group.normal, group.quotient, group.sylow, at.pi1, at.vankampen, at.covering, at.singular, complex.cauchy, complex.residue), stable question IDs, difficulty 1 (definitions/basic calculation), 2 (theorem application), 3 (proof/counterexample/advanced reasoning), language metadata and explanation. Treat IDs as stable; use structured records that safely support LaTeX, vertical bars and backslashes. Prefer a local classic JS-compatible data format (or generated JS from JSON) to avoid runtime fetch in file://.
- Map each book ID + stable stage number to one or more topics, target difficulty range and optional weights/mandatory objectives. Reuse banks only when mathematical scope and prerequisites align; similar titles alone are insufficient. Different editions and chapters can share objectives without falsely treating all chapters as equivalent. Validate mappings against the catalog and source TOCs.
- Draw 2–3 distinct questions without replacement initially (preserve current perfect-attempt clear rule), cover required objectives when feasible; for chapters with more objectives than slots, rotate coverage or define explicitly justified larger assessment. Do not silently reward an unrelated topic or mark an incomplete bank ready. Preserve current 5-question banks and 640 covered stages during migration; no loss of existing XP, progress, or import compatibility. Track unique topics/questions and chapter coverage separately.
- Prevent duplicated choices, invalid answer IDs, unknown topics, dead mappings and repeated prompts within an attempt; test seeded sampling and shuffled choices. Build strict LaTeX and data validation into CI. Have a mathematical reviewer check definitions, theorem assumptions, unique correct answers and explanations; structural validation is not a correctness proof.
- Example (conceptual only): Dummit–Foote, Artin and Gallian chapters that genuinely teach quotient groups can share group.quotient at suitable difficulty; a broad fundamental group chapter can link multiple relevant topics such as at.pi1, at.vankampen and at.covering only if its actual scope includes them. Do not assume those book mappings without checking.
- Keep chapter clear/XP semantics for now. Repeated exposure across books is intended, but review any competitive XP policy separately in Task 07. Advanced proof assessment is later work; do not claim multiple-choice equals proof mastery.

## Task 04 — Uniform book cover pixel grid
Prompt: make downloaded and procedural covers visually coherent using the procedural cover resolution.
- Current tools/pixel_covers.py produces 48×64, while site/js/covers.js draws 32×44; mini and DOM sizes also differ. Unify both to native 32×44, map mini 16×22, list 32×44, detail 96×132; use integer nearest-neighbor scaling and image-rendering:pixelated. Preserve aspect ratio by intentional fit/crop/padding instead of indiscriminate distortion.
- Reprocess original covers locally if available; otherwise deterministically resize existing PNGs to target size without refetching unnecessarily. Preserve provenance data/covers.csv and book IDs. Never commit downloaded full-resolution originals. Respect asset licenses and attribution; do not assume pixelation grants reuse rights. Maintain procedural fallback for failed/low-detail images.
- Use up to 20 colors, no dithering for downloaded icons, and consistent framing/spine where needed; prioritize recognizable series/cover colors and similar apparent pixel density. Do not change existing procedural motifs unnecessarily.
- Update cache invalidation and async image replacement; verify fallback-to-real swap does not change dimensions or layout. Add assertions for all shipped PNG dimensions, mini/list/detail dimensions, pixelated scaling, fallback, light/dark/mobile. Update docs and compare representative covers in a screenshot gallery.

## Task 05 — Compact friend codes and links
Prompt: shorten existing offline friend sharing without losing the data model or breaking old links.
- Current MA1.z.<base64url(deflate-raw(JSON))> already compresses; MA1.j is uncompressed fallback, URL fragment #friend= carries the code. Baseline friends.js, ui.js, main.js, friend-links.test.cjs and site.test.cjs. Measure actual character lengths for empty, typical, advanced and full-catalog synthetic cards.
- Introduce a versioned MA2 compact encoding (proposal: fixed-order arrays or compact binary + UTF-8 + deflate-raw when smaller + base64url; short fragment #f=). Remove redundant fields only when losslessly derivable from a compatible catalog, omit defaults, encode timestamp and numeric values compactly. Prefer stable IDs; if dictionary indices/bitsets are used, use an immutable versioned dictionary with catalog identity and defined fallback. Never decode against arbitrary current order. Preserve nickname/avatar/title, ID, per-field XP, cleared/reading book states, quests, level/total, recency semantics and comparison/map features, including catalog changes.
- Accept all prior MA1.z/MA1.j and #friend= links. New links route to existing acceptance preview, never auto-add. Support direct paste, native sharing, clipboard, file mode, hosting paths, unsupported compression fallback; no new external request. Maintain existing 16 KiB code and 96 KiB inflated caps or stricter justified caps; bound decompression, validate types/IDs, reject malformed/oversized/unknown-version payloads, no HTML injection; never include credentials or session data. Document that offline cards are self-reported, not signed. Do not imply tamper-proofing.
- Report before/after length distributions (median, max, fixture-specific), aim for materially shorter codes (target ~30% median reduction, benchmark rather than promise); choose smaller compatible representation if compression overhead outweighs gain. Tests cover old/new code round trips, full/unicode names, unknown/reordered catalog IDs, duplicate fields, tampering, malicious/oversized payloads, share links, copy and mobile.
- Truly short fixed-length links cannot embed arbitrary full progress without a server. After Task 06, optionally propose opt-in server-issued random expiring/revocable opaque share tokens (at least 128-bit entropy, rate limits, explicit preview/consent, no third-party URL shortener, no hidden upload). This is separate from offline compression; no public server dependency for the first implementation.

## Task 06 — Public accounts deployment
Prompt: prepare and verify a single Node 24 service with HTTPS and persistent SQLite. Follow server/README.md. Owner approves host/budget/domain before deployment. Set PUBLIC_ORIGIN, persistent ATLAS_DB, proxy Host preservation, trusted proxy only if correctly configured, registration mode. Verify health, signup/login/logout, mutual friend request, consent/revocation, session security, restart persistence, backup/restore and Pages ATLAS_ACCOUNT_ORIGIN integration. Do not expose database or credentials. Review rate limiting, abuse, account lifecycle and monitoring before public launch. Document that existing Pages progress requires export/import and server deployment alone does not sync it.

## Task 07 — Progress synchronization and integrity (design first)
Prompt: propose versioned account-based progress, privacy boundaries, conflict resolution, idempotent stage completion, offline queue/retry, catalog/version migration, backups and rollback. Existing browser XP and profile summaries are self-reported; offline quiz answers are visible in code. Distinguish self-tracked learning from verified competitive achievements. For verified modes design server-controlled attempts/answer checks, XP ledger and anti-replay; do not silently make local learning impossible. No false claims of proof mastery or tamper-proof offline XP. Obtain owner approval before migration/API rollout.

## Task 08 — Shared library study mode
Prompt: implement after account server exists and design is reviewed. Study button from a book/chapter; avatar enters a shared room, random vacant seat assigned atomically, current book displayed above avatar. Define room capacity, one active seat per player, heartbeat/lease expiry, reconnect and explicit leave, server-side authoritative seating and idempotency. Use SSE/WebSocket or bounded polling as justified, with HTTPS/auth/rate limits. Show only explicitly shared public study presence; opt out, no leaking private notes. Offline mode may show a solo library without pretending other users are online. Test concurrent entry, full room, reconnect, disconnect, expiry, mobile accessibility.

## Task 09 — Academic progression
Prompt: propose progression Explorer/입문자 → 학사 → 석사 → 박사 → 교수 → 테뉴어. Conditions are not yet approved. Use combinations of core books, field breadth/depth, meaningful quests and assessment rather than total XP alone. Distinguish in-game titles from real academic qualifications. Integrate with existing game.js and quest rules without invalidating prior progress; design migration, tests and explanation UI. Do not finalize numeric requirements without owner approval.

## Task 10 — Advanced mathematics content
Prompt: extend topic banks systematically after 02/03. Prioritize high-use foundational courses (linear algebra, abstract algebra, analysis, topology), then advanced fields. Use verified TOCs, original mathematically reviewed questions, definitions/assumptions, computations, counterexamples, theorem applications and proof-error detection. For actual proof writing, propose separate rubric/human-reviewed or explicitly non-certified practice. Report coverage by field, topic, chapter and difficulty; avoid superficial duplicate questions, invented citations and copied textbook exercises.

## Task 11 — Combinatorics expansion
Prompt: add Graph Theory, Algebraic Combinatorics, Probabilistic Combinatorics, Extremal Combinatorics. Curate books and verified editions/TOCs, map topics and prerequisites, assign XP consistently, update categories/roads/unlocks, geography NEAR/AREAS and translations as necessary; preserve existing book IDs, prior progress, and deterministic placement. Test graph acyclicity, placement, and catalog rebuild. Field boundaries and book selection should be reviewed.

## Task 12 — Map performance
Prompt: benchmark startup, async terrain generation, paint, zoom, memory, long tasks, cold/warm cache on desktop and mobile. Preserve deterministic world, actual loading progress and reduced motion. Consider versioned caching/worker only if measurements justify it and offline mode remains usable. Do not compromise navigation geometry or accessible list fallback; report before/after timings.

## Task 13 — Mac/mobile integration
Prompt: review old lunarjg/Play winter-planner app baseline and integrate only after web architecture stabilizes. Preserve IDs and import/export. Do not claim native builds or real-device sync work without macOS/Android/physical-device checks. Confirm scope and repository access with owner.

## Task 14 — Conquest RPG
See [CONQUEST.md](CONQUEST.md) for the user's direction, proposed balancing and implementation stages. Integrate the combat engine only after the required reviews; the initial prototype is not a playable feature.

## Review checklist
ChatGPT reviewer should examine exact changed commit, diffs, test/CI logs, compatibility, regressions, security, mathematical correctness where applicable and deployment state; report severity, file/line evidence, reproduction or test proposal. Do not edit implementation without explicit user request.
