# Boss question classification v1

Updated from parent snapshot `595784293d093d1b0bdc9322c60c894f274aab6d` and staged applied bank `805c8a7746f1bb27fbead031151bdbc79b3777b6`. Source of truth: `site/questions/boss-classification.js`.

- **Chapter only:** ordinary teaching and practice; includes legacy/basic or unreviewed items. Not a judgment that every item is easy.
- **Shared boss candidate:** selected application, counterexample, or calculation; eligible for field and continent pools and ordinary chapters.
- **Synthesis candidate:** selected cross-concept item; also shared with field bosses. Not a separate exclusive pool.
- Candidate status is provisional and self-screened, not independently mathematically reviewed. No fight is unlocked by this classification. Future unknown IDs are chapter-only pending an explicit classification.
- Exact duplicate prompts use a canonical stable ID. Answer/format disagreements are held out of boss pools. Book coverage uses only actually assigned chapters and primary field; continent matching allocates at most one distinct canonical prompt per required book.
- Field boss target 5–8 questions is a design proposal; counts below are planning metrics. Nonempty fields without candidates and books without allocations must be filled, not silently omitted.

## Results

Assigned distinct prompts: **2981** (2406 chapter-only, 477 shared, 98 synthesis). 167 assigned boss-candidate stable IDs have exact written grading. Registered: 3132 IDs, 2985 distinct prompts. 196 books and 32 fields have candidates; 30 fields have at least five.

| Area | Books | Candidate books | Distinct candidate prompts | Distinct allocated books | Missing |
|---|---:|---:|---:|---:|---:|
| 기초·논리 | 40 | 11 | 20 | 11 | 29 |
| 조합론 섬 | 8 | 8 | 52 | 8 | 0 |
| 대수학 | 63 | 31 | 154 | 31 | 32 |
| 표현론 | 34 | 10 | 19 | 10 | 24 |
| 해석학 | 106 | 38 | 100 | 37 | 69 |
| 기하·위상 | 82 | 34 | 132 | 34 | 48 |
| 정수론 | 31 | 15 | 54 | 15 | 16 |
| 응용수학 | 36 | 36 | 81 | 36 | 0 |
| 튜토리얼 섬 | 35 | 13 | 36 | 10 | 25 |

Full book and field breakdown: `docs/BOSS_QUESTION_COVERAGE.json`.

## 2026-12-11 applied expansion

100 original questions across 25 topic pools, 102 previously unmapped chapters, 55 new exact written answers. Initial author-time classification: 25 chapter-only, 55 shared and 20 synthesis. One existing Stanley inclusion-exclusion question was re-reviewed and promoted. Roles remain provisional. 42,863 isolated JavaScript assertions checked actual catalog, prior/new banks, assignment preservation, exact prompts, grading, seeded rounds and matching. Area definitions were transcribed from world.js; the native test will recompute them directly. Native Node/browser CI and independent mathematical review remain pending. Mappings assess selected objectives, not full chapter scope. Do not auto-promote solely by difficulty label.
