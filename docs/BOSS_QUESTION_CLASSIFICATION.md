# Boss question classification v1

Source of truth: `site/questions/boss-classification.js`. Parent snapshot `5ab82aa87fb3c4c00442fb7c21712567e1a6255c`.

- Chapter-only: standard definitions, standard characterizations, foundational theorem recall, basic practice and unreviewed material.
- Shared boss candidate: selected application, calculation, or counterexample. Synthesis candidate: selected multi-step question, also eligible for field bosses. Roles are provisional author screening.
- Exact duplicate prompts share canonical IDs. Unclassified IDs fail closed. Book pools use assigned chapters and primary field; distinct textbook allocations use maximum matching.
- Chapter coverage is not full mastery. Candidate allocation is not combat readiness.

## Current results

Of **5,448 distinct assigned prompts**, 3,875 are chapter-only, 1,292 are shared
and 281 are synthesis candidates. 413 books across 56 fields have candidates.
A field encounter needs at least 15 distinct candidates and a distinct assignment
for every book. 38 fields meet both conditions before map access is checked.

The tutorial review moved 77 existing prompts (106 IDs including aliases)
into the shared pool. All six starting fields can supply a field encounter.
The five new coastal banks offer 624 bilingual questions including 30 multi-step
synthesis candidates. A further 75 bilingual numerical exercises cover specific
book chapters. Of the new 699 questions, 58 are only available through regional
practice until their chapters have enough distinct families. Run
`node tools/audit-battles.cjs` for assignment gaps.

| Area | Books | Candidate books | Distinct candidates | Matched books | Missing |
|---|---:|---:|---:|---:|---:|
| 기초·논리 | 40 | 38 | 105 | 38 | 2 |
| 조합론 섬 | 8 | 8 | 61 | 8 | 0 |
| 대수학 | 59 | 54 | 280 | 54 | 5 |
| 표현론 | 34 | 31 | 66 | 31 | 3 |
| 해석학 | 106 | 102 | 427 | 101 | 5 |
| 기하·위상 | 82 | 75 | 471 | 75 | 7 |
| 정수론 | 31 | 30 | 111 | 30 | 1 |
| 응용수학 | 36 | 36 | 83 | 36 | 0 |
| 튜토리얼 섬 | 39 | 39 | 133 | 39 | 0 |

Full data: `docs/BOSS_QUESTION_COVERAGE.json`. It is a snapshot: after banks merge, refresh it with
`node tools/question-counts.cjs` (`--check` reports whether it is out of date). Question-bank PRs
need not edit it, and the tests derive their question counts from the shipped banks.

## 300-question chapter-depth expansion

Added 300 distinct original questions across 30 topics and 51 previously unbanked chapters in 21 books. Types: 120 standard definitions/characterizations, 60 theorem recall, 90 exercises, 30 applications. 40 new written answers. Provisional roles: 180 chapter-only, 99 shared, 21 synthesis. All 300 assigned; exact-text duplicate screening against prior questions passed; prior mappings and IDs preserved.

Totals: 4,605 distinct assigned prompts, 2,012/5,451 chapters, 432 playable books, 641 written answers, 1,421 distinct assigned boss candidates (1,175 shared + 246 synthesis). 387 books and 54/55 fields have provisional candidates. Continent allocation counts remain unchanged; chapter coverage is selective, not mastery.

Repository question-test logic passed 77,978 assertions in isolated JavaScript with require/assert shim plus 1,120 explicit grading checks. Native CI and independent mathematical/editorial review pending. See docs/chapter-depth-2-types.json. New loaders: exp-chapter-depth-2.js and exp-chapter-depth-3.js. No merge/deployment.

## Chapter coverage expansion

155 new questions in 26 topics: 77 standard definitions/characterizations, 27 theorem recall, 26 exercises, 25 applications. 115 new chapter mappings in 36 books; 50 have a new question pool and 65 use existing topics only. Reuse is not counted as original authorship. 1961/5451 catalog chapters now have questions. All previous chapter mappings are unchanged. Existing bank density was not modified. 21 new exact written-answer questions.

Repository question test logic passed 73878 assertions in an isolated JS require/assert shim, plus 578 additional grading checks. One exact duplicate draft excluded; no independent semantic deduplication or mathematical approval. Native CI and independent editorial review remain pending. See `docs/chapter-depth-review.json` for mapping and type details.

## Earlier expansion history

## Latest 509-question expansion

64 new topics, 205 new chapter mappings, 105 written answers. Author-time learning types: 196 standard definitions/characterizations, 64 theorem recall, 186 calculations/short exercises, 63 applications. The classification is in `docs/core-concepts-review.json`. Role counts: 261 chapter-only, 185 shared, 63 synthesis. All definitions are chapter-only for now.

All 432 catalog books with chapters now have at least one playable chapter; three unscored entries (`silver`, `weil`, `cartan`) have no chapters and were not changed. All new records are assigned. Existing chapter mappings and IDs were preserved; three exact duplicates from drafts were excluded. This is exact-text duplicate screening, not a proof of conceptual uniqueness. Chapter mappings cover selected objectives, not complete chapter scope.

The repository question test ran in isolated JavaScript with an assertion/require shim (71043 assertions). An additional 1826 explicit new-item grading checks passed. Native Node/browser CI and independent mathematical/editorial review remain pending.

## Previous expansion record

### 660-question expansion

270 analysis, 280 structure (algebra/geometry/number theory/logic), 110 dedicated standard definition and foundational characterization questions. 77 topics, 327 new chapter mappings, 101 exact written answers. New roles: 233 chapter-only, 376 shared, 51 synthesis. All `def.*` IDs are chapter-only. Existing mappings and stable IDs unchanged; all new prompts distinct against the complete previous bank. One staged duplicate was replaced with a compact-operator calculation. All 660 new questions are assigned. Chapter mapping assesses selective objectives, not complete mastery. Existing question-test logic passed 63113 assertions in isolated JS using an assertion/require shim. Native Node/browser CI and independent mathematical review remain pending.


