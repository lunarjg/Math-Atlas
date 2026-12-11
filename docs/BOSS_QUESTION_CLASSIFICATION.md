# Boss question classification v1

Generated from question-bank commit `cbaed413ba39fb1e3da1e5a0f0647004bbc0f8de`. Source of truth: `site/questions/boss-classification.js`.

- **Chapter only:** ordinary teaching and practice; includes legacy/basic or unreviewed items. Not a judgment that every item is easy.
- **Shared boss candidate:** selected application, counterexample, or calculation; eligible for field and continent pools and ordinary chapters.
- **Synthesis candidate:** selected cross-concept item; also shared with field bosses. Not a separate exclusive pool.
- Candidate status is provisional and self-screened, not independently mathematically reviewed. No fight is unlocked by this classification. Future unknown IDs are chapter-only pending an explicit classification.
- Exact duplicate prompts use a canonical stable ID. Answer/format disagreements are held out of boss pools. Book coverage uses only actually assigned chapters and primary field; continent matching allocates at most one distinct canonical prompt per required book.
- Field boss target 5–8 questions is a design proposal; counts below are planning metrics. Nonempty fields without candidates and books without allocations must be filled, not silently omitted.

## Results

The assigned/live bank contains **2,881 distinct prompts**: 2,382 chapter-only, 421 shared boss candidates, 78 synthesis candidates. The registered totals additionally include the five unassigned `ca-complete` IDs (four distinct prompts not otherwise present); they are chapter-only and are not counted as playable boss coverage. Of the assigned boss candidates, 127 stable IDs have exact written-answer grading.

- registeredIds: 3032
- distinctPrompts: 2885
- rolesById: {"chapter":2531,"shared":421,"synthesis":80}
- distinctRole: {"chapter":2386,"shared":421,"synthesis":78}
- heldAliasGroups: 0
- legacyCandidates: 96
- booksWithCandidates: 160
- fieldsWithCandidates: 28
- nonemptyFields: 55
- totalBooks: 435
- fieldSampleThreshold: 5
- fieldsWithFiveCandidates: 26

| Area | Books | Candidate books | Distinct candidate prompts | Distinct allocated books | Missing |
|---|---:|---:|---:|---:|---:|
| 기초·논리 | 40 | 11 | 20 | 11 | 29 |
| 조합론 섬 | 8 | 7 | 51 | 7 | 1 |
| 대수학 | 63 | 31 | 154 | 31 | 32 |
| 표현론 | 34 | 10 | 19 | 10 | 24 |
| 해석학 | 106 | 38 | 100 | 37 | 69 |
| 기하·위상 | 82 | 34 | 132 | 34 | 48 |
| 정수론 | 31 | 15 | 54 | 15 | 16 |
| 응용수학 | 36 | 1 | 6 | 1 | 35 |
| 튜토리얼 섬 | 35 | 13 | 36 | 10 | 25 |

Full book and field breakdown: `docs/BOSS_QUESTION_COVERAGE.json`.

For new authors: choose role before writing, explicitly list stable IDs in the manifest, preserve independent prompts, check assumptions and distractors, document estimated time and obtain mathematical review before actual boss unlock. Do not auto-promote solely by difficulty label.
