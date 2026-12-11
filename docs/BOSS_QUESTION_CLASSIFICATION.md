# Boss question classification v1

Updated from parent snapshot `4e525c28c981c4abb88cf3069762e0ed6a2b0f2e` with 660 new records. Source of truth: `site/questions/boss-classification.js`.

- Chapter-only: standard definitions, foundational characterization, basic practice, theorem recall, unreviewed material. The dedicated definition bank tests generally accepted mathematical definitions, not text-specific terminology.
- Shared boss candidate: selected transferable calculation, application, or counterexample. Synthesis candidate: selected multi-concept application; also eligible for field bosses.
- All labels are provisional author screening, not independent mathematical verification or combat readiness. Exact duplicate prompts share a canonical ID; future unclassified IDs fail closed.
- Book coverage uses assigned chapters and primary field. Continent matching uses distinct canonical prompts per book, not just the number available.

## Results

Assigned distinct prompts: **3641** (2639 chapter-only, 853 shared, 149 synthesis). 266 assigned boss-candidate IDs have written grading. 308 books and 52 fields have candidates; 50 fields have at least five.

| Area | Books | Candidate books | Distinct candidates | Matched books | Missing |
|---|---:|---:|---:|---:|---:|
| 기초·논리 | 40 | 25 | 50 | 25 | 15 |
| 조합론 섬 | 8 | 8 | 52 | 8 | 0 |
| 대수학 | 63 | 49 | 217 | 49 | 14 |
| 표현론 | 34 | 20 | 43 | 20 | 14 |
| 해석학 | 106 | 85 | 315 | 84 | 22 |
| 기하·위상 | 82 | 48 | 194 | 48 | 34 |
| 정수론 | 31 | 24 | 87 | 24 | 7 |
| 응용수학 | 36 | 36 | 81 | 36 | 0 |
| 튜토리얼 섬 | 35 | 13 | 36 | 10 | 25 |

Full results: `docs/BOSS_QUESTION_COVERAGE.json`.

## 660-question expansion

270 analysis, 280 structure (algebra/geometry/number theory/logic), 110 dedicated standard definition and foundational characterization questions. 77 topics, 327 new chapter mappings, 101 exact written answers. New roles: 233 chapter-only, 376 shared, 51 synthesis. All `def.*` IDs are chapter-only. Existing mappings and stable IDs unchanged; all new prompts distinct against the complete previous bank. One staged duplicate was replaced with a compact-operator calculation. All 660 new questions are assigned. Chapter mapping assesses selective objectives, not complete mastery. Existing question-test logic passed 63113 assertions in isolated JS using an assertion/require shim. Native Node/browser CI and independent mathematical review remain pending.
