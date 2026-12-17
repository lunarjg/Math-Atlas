# Math Atlas

전공 수학 교재를 따라 탐험하는 학습 게임입니다. 장별 도전에 성공하면 XP를 얻고,
지도의 길을 따라 다음 교재를 찾을 수 있습니다.

[개발 로드맵과 남은 작업](ROADMAP.md) · [개발 인계 기록](HANDOFF.md)

## Play and deploy

Run `node tools/vendor_katex.mjs` once while online to prepare the pinned local math assets and
`node tools/build-banks.cjs` to build the question banks (again after any bank changes), then open
`site/index.html` to play locally (including offline). The root `index.html` is the searchable catalog.
For GitHub Pages, select **Settings → Pages → Source → GitHub Actions**.
The **Publish Math Atlas** workflow publishes the game when site files change on
`development`. Use **Run workflow** for the first deployment if Pages was enabled after the push.
The Pages edition saves progress in the browser and supports sharing friend codes.

For public registration and mutual friend requests, run the Node.js 24 service with persistent
SQLite storage and HTTPS. See [server setup](server/README.md).

## Question banks

Question sources live in `site/questions/` (Korean) and `site/js/quiz-en-*.js` (English). A new
chapter bank is one file, `site/questions/<field>-chapters-NN.js`, with its English in
`site/js/quiz-en-<field>-chapters-NN.js`; nothing else needs editing. `tools/bank-sources.cjs` gives
the load order, and `tools/build-banks.cjs` turns the sources into `site/banks/`: a small manifest the
page loads at start (chapter sizes, boss gates, coast fields) and one hashed chunk per source file
that a battle loads when it starts, with English chunks only in English mode. The account server
builds the same files in memory when it starts; GitHub Pages and CI run the build. `site/banks/` is
not committed. After merging banks, run `node tools/question-counts.cjs` to refresh the coverage
reports, including `docs/QUESTION_GAPS.md`: the chapters that still need questions, in the order
players meet them.

A bank PR that adds exactly those two files merges itself once a maintainer labels it
**문제은행 승인** and the validation workflow has passed (`.github/workflows/bank-automerge.yml`);
a new push to the PR removes the label. The merge then republishes GitHub Pages, and the account
server picks it up with its next update.

## Install and offline play

Served over HTTPS (or from localhost), the game is an installable web app: `site/app.webmanifest`
names it and its icons in `site/icons/`, and the service worker `site/sw.js` keeps the page, its
scripts, styles and fonts on the device. `site/js/offline.js` downloads every question chunk in the
background a few seconds after the map opens, unless Settings → App and offline play says to load
them only when a battle needs them; then battles open at once and the game plays with no network.
The page itself is fetched from the network first, so an online visit always runs the newest version.
Versioned files and hashed chunks are kept until a newer page names new ones, so an update downloads
only what changed; a long-open page offers a reload when it sees a newer version. `/api/` is never
cached. Browser tests run without the worker unless they set `localStorage['math-atlas-test-offline']`
(see `site/tests/pwa.test.cjs`).

## Catalog build

Everything the site and apps show comes from the text files in `data/`, compiled by `build.py`.
Edit the text files, run `python3 build.py`, commit both the inputs and the regenerated outputs.
The game loads `site/catalog.js` at start (books, chapters, roads, quests) and, once the map is up,
`site/catalog-details.js` with the reading notes a book page shows (each chapter's and road's reason
and the book's scope). Source links and editorial notes stay in `catalog.json`.

## XP rule

- One stage = one numbered chapter (or section/part when that is how the book is divided).
- **25 XP = a basic chapter of a first course.** Typical ranges: 15–30 introductory, 30–45 core
  undergraduate, 45–60 graduate core, 60–75 heavy chapters; part-level stages of huge books up to 90.
- XP is earned once per stage. Each stage carries a one-line Korean reason (`why`).
- Excluded: preface, unnumbered/motivational introductions, bibliography, index, answers, appendices.
  Numbered preliminary chapters (e.g. chapter 0) are kept.
- Tables of contents must be checked against a real source; the source URL and any caveat
  ("기억에 따름" = chapter numerals from memory, unverified section titles, other edition) go in the notes.

## Input files (`data/`)

| File | Format |
|---|---|
| `books-v1.csv`, `chapters-v1.csv` | The first 60-book list (CSV). |
| `additions-N.txt` | Later books. `@book id \| edition \| source \| notes [\| status]` updates a v1 book; `@new id \| title \| author \| edition \| source \| notes` adds one. Following lines: `label \| chapter title \| XP \| reason`. Labels may be numbers, Roman numerals (I–XX), `0`, `Part II`, `1.1`; their numbers must be unique within a book. |
| `categories.txt` | `@tutorial key,…` marks the tutorial island (general-education fields open from the start; catalog sets `tutorial: true`); `@era key \| 한국어 \| English \| years \| drawing style`; `@cat key \| 한국어 \| English \| era \| origin note`; then `book id \| field1, field2` (first = primary field, which gets the book's XP on the map); `@listed id,…` marks books from the user's original list. |
| `roads.txt` | `from \| to \| kind \| reason`, kind = `prereq` (read `from` first), `next` (natural continuation), `bridge` (to another field). Roads touching books not yet listed are held back automatically. No loops allowed. |
| `unlocks.txt` | `@unlock field \| requirements \| reason` and `@quest id \| name \| requirements \| title reward \| description`. Requirements: `,` = AND, `/` = OR; atoms `field:XP`, `book:id` (all stages cleared), `regions:N` (fields with any XP), `any:XP` (some field ≥ XP), `xp:N` (total). Empty = open from the start. Locks are soft (recommendations, never blocking). |
| `unlocks.txt` (titles) | `@tutorial-quest` = a quest in the tutorial chain (ordered as written, `kind: tutorial`, `step`). `@rank fraction \| title template \| text` generates a title per field at that fraction of the field's total XP (`{ko}` = field name, `kind: rank`). `@fieldtitle field \| fraction \| title \| text` adds a field-specific title (`kind: field`). Quests whose field has too few scored books yet are held back and listed by the build. |
| `covers.csv` | Written by `tools/pixel_covers.py`: where each pixel cover came from. |
| `staging/` | Raw research: `toc/<id>.txt` (verified TOCs, header `@book id \| title \| authors \| edition \| categories \| source \| notes` then `label \| title`), `zb/` (zbMATH), `crossref/`, `crossref-selection.txt`. |

## Outputs

`books.csv`, `chapter-xp.csv`, `math-books.sqlite` (tables eras, categories, books, book_categories,
chapters, roads, FTS5 `search` with trigram tokenizer), `catalog.json`, `index.html` (list page built
from `page.html`), `site/catalog.js` (`window.CATALOG = …` for the website).

`catalog.json` (version 2): `xpRule`, `eras[]`, `categories[] {key, ko, en, era, origin}`,
`books[] {id, title, author, edition, categories[], scope, status, notes, source, totalXP,
cover {series, image?}, stages[] {n, label, title, xp, why}}`, `roads[] {from, to, kind, why}`,
`unlocks[] {field, requires, why}`, `quests[] {id, kind (quest|tutorial|rank|field), name, requires, title, why, step?, field?, level?}`.
`requires` is a list of AND-groups, each a list of OR-atoms such as `{"field": key, "xp": n}`,
`{"book": id}`, `{"regions": n}`, `{"any": n}`, `{"xp": n}`.

## Pixel covers

```bash
python3 tools/pixel_covers.py fetch /some/folder/outside/the/repo   # Open Library, by ISBN then title/author
python3 tools/pixel_covers.py pixel /same/folder                      # site/covers/<id>.png (48x64, ≤20 colours)
python3 build.py                                                      # links cover.image in the catalog
```

Only the pixel icons are committed, never the downloaded originals. `overrides.json` in the raw folder
can point a book at a hand-supplied cover image. Books without a cover get a procedural cover on the site.
Open Library covers may show a different edition; `covers.csv` has a `checked` column for review.
