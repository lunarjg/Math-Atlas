# Boss question classification v1

Source of truth: `site/questions/boss-classification.js`. Updated from parent `14776fc58a8ee729a10246036765889f1ea53852` with 509 new authored records.

- Chapter-only: standard definitions, standard characterizations, foundational theorem recall, basic practice and unreviewed material. Questions must test transferable mathematical concepts, not author-specific terminology.
- Shared boss candidate: selected application, calculation, or counterexample. Synthesis candidate: selected multi-concept question also eligible for field bosses. Labels are provisional, not independent approval.
- Exact duplicate prompts share canonical IDs; unclassified IDs fail closed. Book pools use actually assigned chapters and primary field. Distinct allocations use maximum matching, not counts alone.
- No combat unlock or full-chapter mastery is asserted by these metrics.

## Current results

Assigned distinct prompts: **4150** (2900 chapter-only, 1038 shared, 212 synthesis). 369 assigned boss-candidate IDs use written grading. 387 books and 54 fields have candidates; 53 fields have at least five.

| Area | Books | Candidate books | Distinct candidates | Matched books | Missing |
|---|---:|---:|---:|---:|---:|
| 기초·논리 | 40 | 38 | 93 | 38 | 2 |
| 조합론 섬 | 8 | 8 | 52 | 8 | 0 |
| 대수학 | 63 | 58 | 244 | 58 | 5 |
| 표현론 | 34 | 31 | 66 | 31 | 3 |
| 해석학 | 106 | 101 | 373 | 100 | 6 |
| 기하·위상 | 82 | 72 | 283 | 72 | 10 |
| 정수론 | 31 | 30 | 111 | 30 | 1 |
| 응용수학 | 36 | 36 | 81 | 36 | 0 |
| 튜토리얼 섬 | 35 | 13 | 36 | 10 | 25 |

Full data: `docs/BOSS_QUESTION_COVERAGE.json`.

## Latest 509-question expansion

64 new topics, 205 new chapter mappings, 105 written answers. Author-time learning types: 196 standard definitions/characterizations, 64 theorem recall, 186 calculations/short exercises, 63 applications. The classification is in `docs/core-concepts-review.json`. Role counts: 261 chapter-only, 185 shared, 63 synthesis. All definitions are chapter-only for now.

All 432 catalog books with chapters now have at least one playable chapter; three unscored entries (`silver`, `weil`, `cartan`) have no chapters and were not changed. All new records are assigned. Existing chapter mappings and IDs were preserved; three exact duplicates from drafts were excluded. This is exact-text duplicate screening, not a proof of conceptual uniqueness. Chapter mappings cover selected objectives, not complete chapter scope.

The repository question test ran in isolated JavaScript with an assertion/require shim (71043 assertions). An additional 1826 explicit new-item grading checks passed. Native Node/browser CI and independent mathematical/editorial review remain pending.

## Previous expansion record

### 660-question expansion

270 analysis, 280 structure (algebra/geometry/number theory/logic), 110 dedicated standard definition and foundational characterization questions. 77 topics, 327 new chapter mappings, 101 exact written answers. New roles: 233 chapter-only, 376 shared, 51 synthesis. All `def.*` IDs are chapter-only. Existing mappings and stable IDs unchanged; all new prompts distinct against the complete previous bank. One staged duplicate was replaced with a compact-operator calculation. All 660 new questions are assigned. Chapter mapping assesses selective objectives, not complete mastery. Existing question-test logic passed 63113 assertions in isolated JS using an assertion/require shim. Native Node/browser CI and independent mathematical review remain pending.

