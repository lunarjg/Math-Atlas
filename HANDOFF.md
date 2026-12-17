> [ROADMAP.md](ROADMAP.md)에서 다음 작업을 고른다. 구현 PR에는 검증이 끝난 항목을 로드맵에서 삭제하는 변경도 포함한다. 이 문서에는 변경 내용과 검증 근거를 남긴다.

## 장비 수집 · 미획득 실루엣

- [탐험 도감](docs/field-guide/mystery.png) · [두 아이템 동시 획득](docs/field-guide/reveal.png)
- 기존 무기와 지역 장비 보유 기록을 사용한다. 도감, 지역 수집, 책·분야 보상, 사냥 및 보스 화면에서 미획득 장비의 이름과 능력치, 기술을 가린다. 획득처와 조건, 드롭 확률, 희귀도는 공개한다. 구매 판단이 필요한 상점 방어구는 가격과 효과를 그대로 보여 준다.
- 분야 안내에서 전용 무기 2개와 지역 공용 무기·방어구 각 4개의 수집 현황을 따로 볼 수 있다. 장비 실루엣은 기존 그림과 나중에 로드되는 PNG에 같은 마스크를 적용한다. 보유 장비는 컬러로 표시한다.
- 최초 드롭은 실루엣 → 흰빛 → 실제 장비 순으로 공개한다. 동작 줄이기 설정에서는 즉시 공개한다. 자동 보관 후 승리 창에서 바로 장착할 수 있다. 중복 획득은 안내만 표시한다. 확률, 능력치, 저장 형식과 첫 승리 보상 규칙은 유지한다.
- 로컬 HTTP와 Chromium에서 field-guide, skills, loot, encounters, hub, armory, site(63개 검사) 통과. 픽셀 색상, 접근성 이름, 드롭 동시 획득, 즉시 장착, 재도전 중복 방지, 재접속을 포함한다. 획득 화면은 테스트에서만 난수를 고정했다. 별도 게스트로 390px 한국어와 320px 영어 다크 모드를 확인했다. Node에서 relics, combat, battles 통과.

## v0.4 · 탐험

- [지도](docs/exploration/map.png) · [상대 선택](docs/exploration/encounter.png) · [엘리트 전투](docs/exploration/elite.png) · [재접속 후 정복 지형](docs/exploration/restored.png)
- 탐험 지도에서 몬스터를 누르거나 분야 안내에서 ‘몬스터 선택’을 연다. 해당 분야에서 지금 전투가 가능한 장을 종류별로 하나씩, 최대 4종까지 보여 준다. 미완료 장을 우선하며 교재와 장, 특성, 보상, 보유 여부를 표시한다. 지도를 멀리 축소하거나 책까지 확대하면 분야 안내로 진입할 수 있다.
- 시험 수치로 일반은 내 HP 4, 엘리트는 HP 2에 챕터 무기 확률 2배를 적용했다. 미적분학은 5%와 10%다. 지역 장비와 보스 드롭은 그대로다. 첫 승리는 기존 챕터 보상을 한 번 지급하고 재도전은 장비만 추첨한다. 엘리트는 금빛 문양으로 표시한다.
- 기존 분야 보스 승리 기록으로 지형에 초록빛과 금색 테두리를 입힌다. 별도 저장 필드를 추가하지 않았다. 지역별 규칙과 다단계 보스는 다음 작업이다.
- 로컬 HTTP와 Chromium에서 encounters, dungeon, skills, loot, armory, field-guide, progress-tabs, site(63개 검사) 통과. 390×844 임시 게스트로 미적분학 밤날개 일반 퇴장 → 엘리트 패배 → 재시도 정답 5개 → 25 XP와 50골드를 확인했다. 지형은 테스트용 미적분학 보스 승리 기록을 주입해 새로고침 전후 색상 변화를 비교했다. 별도 영어 다크 모드에서 키보드 진입과 320px 너비를 확인했다. Node에서 relics, combat, battles, world 통과.

## 튜토리얼 장비 아이콘

- [장비 10종 미리보기](docs/field-guide/tutorial-gear.png) · [모바일 도감](docs/field-guide/tutorial-guide.png) · [획득 화면](docs/field-guide/tutorial-drop.png)
- PixelLab Pixen으로 튜토리얼 섬 무기 4종과 방어구 4종, 미적분학 챕터 마도서와 분야 보스 컴퍼스를 제작했다. 마도서의 적분 기호는 PixelLab 픽셀 편집기로 다듬었다. 원본은 `site/pixel/gear/<item.id>.png`에 있는 투명 24×24 PNG다. 게임 실행에 PixelLab 계정이나 API 키가 필요하지 않다.
- `MA.sprites.icon`을 쓰는 도감, 획득 화면, 장비 목록과 로비 슬롯에 적용했다. 캐릭터가 착용한 모습과 전투 동작은 기존 그림을 유지한다. 장비 ID, 확률, 능력치와 저장 형식도 그대로다.
- 로컬 HTTP에서 Chromium으로 field-guide, loot, armory, skills, hub 통과. field-guide는 도감에서 10개 PNG의 크기와 경로 중복을 검사한다. 별도 임시 게스트에서 10개 요청을 차단해도 기존 그림으로 표시되고 미적분학 보스 화면으로 이동했다. 획득 화면은 테스트에서만 드롭을 고정했다. Node의 relics, combat, battles도 통과했다.

## v0.3 · 전투 기술과 수집 (2026-12-17)

- 로비 레벨 옆에서 다음 기술과 효과를 확인한다. Lv.1 막기, Lv.2 회복, Lv.4 자동 연쇄 회복을 적용했다. 무기 형태별로 결계·흡수·승부수 중 하나를 추가한다. 직접 쓰는 기술은 전투당 하나이며 제출 전 다시 누르면 취소한다. 보스 시간 초과도 한 턴이다. 미적분학 보스 전술과 별도로 처리한다.
- 36종의 일반 몬스터에 지역 내 순서대로 개화, 가시, 급강하, 기습을 배정했다. 위험 턴과 피해 이유를 표시한다. 연속 정답은 오답 시 초기화하며 기존 보스 치명타 판정과 독립적이다. 기술로 첫 클리어 정답 5개를 줄일 수 없다. 전투 중 상태는 저장하지 않는다.
- 도감과 지역 수집에서 플레이 가능한 장 또는 보스 조건으로 이동한다. 드롭 확률은 그대로다. 획득 등급은 일반(5% 초과), 고급(5% 이하), 희귀(3% 이하), 영웅(1% 이하), 전설(0.5% 이하) 순으로 더 낮은 확률 구간을 우선한다. 동시 획득은 가장 높은 등급으로 연출한다. 직접 그리는 장비에는 적분 기호, 삼각형 가드, 방어구 문양을 추가했다. 기존 전용 PNG는 유지한다.
- 로컬 검사. combat, battles, relics와 Chromium의 hub, skills, dungeon, written-quiz, loot, field-guide 통과. 도감 이동, 결계로 급강하 방어, 회복, 미획득·중복, 모션 감소 상태 전설 연출, 재접속과 보스 재도전을 검사했다. 테스트용 장비와 확률 고정은 임시 프로필에서만 사용했다. 장비 198종의 기본 도트는 중복 0개였다.

### 튜토리얼 몬스터와 필드 보스

- [그림 10종](docs/field-guide/tutorial-enemies.png) · [첫 던전](docs/field-guide/tutorial-slime.png) · [미적분학 보스](docs/field-guide/tutorial-pincer.png)
- PixelLab Pixen으로 일반 몬스터 4종(32×32), 필드 보스 6종(48×48)을 제작했다. 도감과 전투가 같은 PNG를 쓴다. 일반 몬스터 새싹콩과 이름이 겹치던 이산수학 보스만 이진나무(Binary Treant)로 바꿨다. 적 ID, 전투 규칙, 보상, 저장 형식, 대륙 보스는 그대로다.
- Chromium의 dungeon, field-guide와 Node의 relics, combat, battles 통과. field-guide에서 도감의 PNG 크기와 경로 중복을 검사한다. 별도 로컬 테스트에서 모션 감소를 켜고 이미지 응답을 지연시켰을 때 10개 전투 캔버스 모두 기존 그림에서 PNG로 교체됐고 잘림이 없었다. 이미지 요청을 차단했을 때도 도감과 미적분학 보스 진입을 확인했다.

## v0.2 · 던전과 미적분학 보스 (2026-12-17)

- R1·R2. 첫 클리어는 서로 다른 5문제, 내 HP 4. 오답만 뒤로 보내고 객관식 정답 위치를 바꾼다. 연안 생성 문항은 주제 ID, 다른 문항은 숫자와 공백을 정규화한 질문 문구로 묶어 각 묶음을 2개로 제한한다. 문장이 크게 다른 같은 풀이까지 자동 판별하지는 못한다. 연결 2,965장 중 플레이 가능한 2,863장의 덱을 검사했다. 기존 4문항 102장은 준비 중이다.
- R3. 지도와 퀘스트는 첫 장부터 가능한 책을 우선한다. 책의 읽기 순서인 `next`와 다음 미완료 던전인 `playable`은 별개다. 미적분학에서는 OpenStax 1장, 기초 해석학에서는 Pugh 1장이 추천됐다. Spivak의 1장은 준비 중이므로 버튼은 2장으로 연결한다.
- R5. 재도전 정답 수는 무기를 포함한 분야 공격력으로 48을 나누어 올림한 뒤 2~4로 제한한다. 최초 XP와 골드는 추가 지급하지 않는다. 장비는 기존 확률로만 획득한다. #444의 확정 지급과 레벨·보스 HP 조정은 포함하지 않았다. 해당 PR을 그대로 병합하면 전투 규칙이 충돌한다.
- R6. 미적분학 분야 보스만 HP가 처음 절반 이하일 때 타이머가 없는 전술 선택을 연다. 다음 3문제 동안 강공은 주고받는 피해 1.5배, 방어는 첫 오답 또는 시간 초과 피해를 한 번 막는다. 보스 HP와 보상, 저장 형식은 유지했다.
- 검증. `site/tests/`의 questions, banks, battles, combat, algebra-topology, coast와 Chromium의 dungeon, field-guide, written-quiz, question-banks(399/399), hub 통과. 별도 모바일 게스트에서 OpenStax 첫 문제 오답 후 총 6회 제출로 18 XP와 50골드 획득. 테스트용 무기를 넣어 미착용 4회와 착용 3회로 재도전했고 잔액은 같았다. 미적분학 보스 방어 승리, 강공 재도전, 해금, 새로고침을 확인했다.
- 후속 관찰. 첫 보스까지 제출 수, 전투 중 포기율과 승리 후 안내 없이 다음 전투를 시작하는 비율을 실제 플레이테스트에서 비교한다. 자동화한 진입은 자발적 재도전으로 세지 않는다.

## 보스 탭 XP 표시 (R4)

- 지도와 같은 총 XP를 보여 주고, 그 안에 포함된 보스 보상을 괄호에 표시한다. 골드와 다이아는 별도 줄에 표시한다. 저장과 보상 계산은 그대로다.
- `node site/tests/battles.test.cjs`와 `node site/tests/dungeon.test.cjs` 통과. 모바일 Chromium에서 일반전 직후 15 XP 중 보스 0 XP, 필드 보스 첫 승리와 재도전 후 115 XP 중 보스 100 XP를 확인했다. 같은 저장을 새로고침한 뒤 영어 표시도 확인했다.

## English for prob-intro and combinatorics (2026-12-13)

- Draft PRs #40 (prob-intro, 175) and #41 (combinatorics, 140) merged together. Both were
  drafts because native tests had not run; here `questions`, `katex`, `math-text`, `english`,
  `algebra-topology` and the full CI list ran. `katex.test` now loads every English file from
  `index.html`, so only the two script lines were needed.
- Every chapter question now has English except one in general-math.
  `tools/reports/translation-stage0-inventory.json` (from #41) is that PR's snapshot, not live.

## Bank PRs without conflicts, boss lead question, map labels (2026-12-13)

- Banks #102–#107 merged together (counts recomputed: 7538 registered IDs).
- Chapter banks now sit in two sorted blocks in `site/index.html` (42 question files, 42
  English files). Reordering was checked to change nothing: every chapter's pool, the first ID
  per prompt (exposure), boss roles and all English text hash the same before and after.
  `questions.test` keeps the blocks sorted and forbids `supplement(` inside them.
- A bank file may declare its own boss roles: `(MA.bossRoles ||= []).push({chapterOnly:[...]})`,
  read by `boss-classification.js`. `measure-chapters-09.js` was moved over as the example.
- `question-banks.test` no longer has a hand list of bank chapters: it plays the first chapter of
  every file in the block (42).
- So a bank PR now touches only its two files and two sorted lines in `index.html`. Two PRs of the
  same field with consecutive numbers still meet in `index.html`; others merge cleanly.
- Flaky CI: `coast-play` failed twice today (`first.difficulty` null). A field boss deck started
  with a random book; 3 of 8 combinatorics books have no difficulty-3 question, so 103/300
  sampled decks opened with an easier question. Pools led by harder questions now deal first
  (0/300). The `site.test` reload flake noted below did not appear in the last 100 CI runs.
- Province labels that collide try ±1–2 rows before they are dropped. Remaining unlabelled
  provinces in a 5-position sample sit under HUD panels.

## Banks #95–#100, study time sync, night map (2026-12-13)

- Six more bank PRs (#95–#100) merged on one branch. Conflicts were line additions; the union
  merge also brought back the old fixed counts and broke the coverage JSON, so the counts were
  dropped again and the report regenerated with `tools/question-counts.cjs`, which now says to
  take one side of a broken report and rerun.
- Library study totals (`days`, `books` in ms) travel with the account save as `studyTime`;
  joining keeps the larger value per key (two devices on one day count once, the larger).
  Merged time is marked credited, so it can never become study XP here. The server accepts at
  most 400 days (≤ 24 h each) and 2000 books. Finishing a library session saves to the account.
  There is no manual export/import any more (removed when account saves arrived), so nothing else
  needed the log.
- Night map paper lightened (~15 %) so the far view reads better.
- Base map caching was measured, not built: load to ready is about 2.7 s in Chromium, of which
  world generation is ~0.7 s and the base paint ~0.8 s. The base layer is 2942×2090 (24 MB RGBA
  per day/night), too large to cache in browser storage for a ~0.5 s gain.

## Question counts computed, map zoom-out limit (2026-12-13)

- PRs #87–#92 (six banks) conflicted with each other only because each hand-edited the same
  counts. They were merged together as #94.
- `tools/question-counts.cjs` now rewrites `docs/BOSS_QUESTION_COVERAGE.json` from the shipped
  banks (`--check` reports staleness). `questions`, `battles` and `algebra-topology` tests no
  longer compare against fixed counts: they check invariants and keep the current totals as
  floors. A question-bank PR still adds its files to `site/index.html`,
  `boss-classification.js` and `question-banks.test.cjs`; those are simple line additions.
- Map zoom-out now stops when the whole map fits the free area (was down to 0.25×), and the
  map is centred there. `site.test` checks the wheel and the − button stop at the fit.

## Final boss gate, question history sync (2026-12-13)

- The final boss opens once every continent boss with books has fallen. Chapters still
  waiting for questions no longer block it. The applied continent is on hold, so for now
  the final boss stays locked until applied opens.
- Account saves carry `seen`: the newest 1,000 recently seen question IDs. Loading a save
  merges them into the device history as older than its own; merging two saves joins them.
  The server accepts `seen` as at most 1,000 strings. It keeps question history out of
  game progress. History only travels when progress is saved (chapter or boss wins).
- A defeat (chapter or boss) dims the screen to a large **패배** that drops in and shakes,
  with retry on the left and leave on the right. The last question folds under
  "마지막 문제 보기". Both buttons hold for 700 ms against a double tap. Reduced motion
  turns the animation off.

## Balance pass, rare weapons, labels (2026-12-13)

- Field understanding is scaled to the field: full (+40) after 20 cleared chapters, or after
  every playable chapter of a smaller field. Before, a 5-chapter field could never pass +10.
  A fully cleared field now needs 5–6 answers everywhere. Continent and final bosses average
  only fields that have playable chapters (applied had four without any).
  Numerical, optimization, math-phys and info-theory still have no playable chapters.
- Weapons are rarer. Chapter weapons drop at 5/4/3/2/1% by tier (were 24/18/12/8/5), field
  and continent boss weapons at double that, regional weapons at 2/1/0.5/0.1% (were 9/4/2/0.5).
  Armor is unchanged.
- "Update Soon" is now "문제 준비 중" on chapters and "준비 중" on regions and map labels.
- Boss forfeits in tests go through `tests/forfeit.cjs`, which reports dialog openings,
  closings and keys if the confirmation is missing. A CI run once found no confirmation at
  all after Escape; ~100 throttled local attempts did not reproduce it.

## Monsters as lessons, bosses by understanding (2026-12-13)

- Seals are gone. A field boss is ready when its books hold ten distinct questions;
  55 of 56 field bosses qualify (general algebra groups has eight). Boss HP is
  300/600/1000. Attack = 10 + field understanding (max 40, full after 20 cleared chapters
  or every playable chapter of a smaller field)
  + level (max 20) + half the prerequisites' understanding (max 20) + weapon bonus.
  Continent and final bosses average the understanding of fields that have chapters.
  A fully cleared field needs 5–6 answers; numerical, optimization, math-phys and
  info-theory have no playable chapters yet, so only prerequisites help there.
  An unprepared calculus boss needs about 28 correct answers.
- Boss decks recycle: missed questions come back first after each lap, never the
  question just answered. The battle intro and boss card show the attack breakdown.

## Character creation and library (2026-12-12)

- First entry after the title offers a 48×60 character editor for new players.
  Reopen it in the lobby. Four hairstyles, five hair colors, three skin tones
  and four outfits give 240 looks. Existing avatar IDs 0–11 retain their
  portraits. IDs 12–251 travel in the same account, friend and seat fields.
  Character choices are cosmetic. Equipment stats remain separate.
- Enter the library directly from the lobby or map. A free study timer starts
  before any book selection. Book tracking is optional and stays local.
  Chapter Study buttons have been removed. Time awards no XP or gold.
- Open chat in the signed-in shared room. Messages are delivered live via SSE
  to current room seats only. Closing clears this tab's draft and messages.
  Guests can study alone. No chat history or offline delivery. See docs/LIBRARY.md.
  Roll out the Node server and static client together for avatar and chat support.
- Tested guest and account character saves, all 240 sprite combinations, mobile
  combat, chat across two isolated local accounts and browser contexts, study
  recovery, and server validation. All 29 server tests and 63 title checks passed.
  No production database, live account, or physical device was used.

## Five coastal regions and dungeon loot (2026-12-12)

- Calculus opens basic analysis, proofs opens point-set topology, introductory
  linear algebra opens differential geometry, and discrete mathematics opens
  Combinatorics Island. Both of the last two bosses are needed for general
  algebra. Three distinct clears in analysis, topology or algebra open their
  advanced routes. The four combinatorics previews and differential topology
  stay under clouds. Settlements, terrain and roads are built only for open
  areas. Scripts and the catalog load up front. The opening chart has 39 towns.
- Region practice includes 126 basic analysis, 115 point-set topology, 122
  differential geometry, 131 algebra and 130 combinatorics questions. Each
  five-question fight samples different families with bilingual feedback and
  grants no progress or loot. Another 75 short-answer problems are chapter
  exercises. New content totals 472 direct answers, 95 multiple choice and
  132 true/false. No new tutorial or logic questions. Review is provisional.
- The catalog has 2,018 battle-ready chapters, up from 1,952. Unavailable
  chapters show Update Soon. Run `node tools/audit-battles.cjs` for the 25
  short pools affecting 102 chapters. Every field still requires 15 distinct
  correct answers, zero HP and all book seals. Six hard questions appear in
  the opening 15 where available. All six tutorial bosses and four of the
  five coast bosses are playable. Basic analysis still needs Cartan chapters,
  complex analysis needs Silver, and the final allocation lacks 23 books.
- Regional gear rolls separately from ordinary weapons on chapter wins and
  replays. An eligible item has a 0.5–12% chance. Milestones unlock chances.
  Pre-change saves retain earned gear based on original book geography.
  New loot shines in the victory scene. Duplicates, practice and missed rolls
  do not trigger it. Deploy the server with support for `relics` before the
  new account client. This branch has not been deployed.
- Node coverage, questions, combat, battle, algebra-topology, relics, study,
  math-text, KaTeX, world and 26 server tests passed. Chromium with synthetic
  profiles passed all five mobile practice battles, timed island field boss,
  39-seal tutorial boss, mixed inputs, 55 map checks, replays, armor, drops,
  equipment and cross-tab persistence. Drop tests control random rolls.
  No physical phone or production account was used.

## Guest play and algebra / topology dungeons (2026-12-12)

- Start as a guest from the title, including a remembered account's welcome screen.
  A guest uses the existing browser save and never joins the shared library or uploads
  progress. Refresh keeps this tab in guest mode. Signing in opens the account save.
  A guest save on GitHub Pages is separate from an Oracle origin.
- Each distinct cleared battle-ready chapter now contributes its catalog XP and
  50 gold, including prior clears. Replays do not earn either reward. Undo reverses
  both and requires enough unspent gold to preserve purchased equipment.
- In the nine algebra fields and four topology fields, 461 of 1,166 chapters have
  playable banks. All 1,329 distinct questions in them now have Korean and English
  prompts, choices and explanations. Added 874 translations and reviewed 104
  ambiguous or imprecise items in both languages. Existing IDs and answer positions
  remain stable. The other 705 chapters still need content. No unlock gates changed.
- Run `node site/tests/algebra-topology.test.cjs` for all 461 victories, replay
  accounting and a save reload (21,325 book XP and 23,050 gold). Also ran
  battles, relics, questions, question-banks and KaTeX tests and local Chromium
  sessions for guest entry, Dummit & Foote chapter 1, replay in English, Munkres
  chapter 2 and persistence. The title suite covers guest isolation with a signed-in
  sibling tab. Physical phones and Oracle require independent verification.

## Account nicknames and private autosave (2026-12-12)

- Registration still takes credentials only. Successful signup opens nickname setup.
  Existing users without a nickname resume setup after login or reload. The browser
  tab and sign-in screen show Math Atlas without a subtitle in both languages.
- The account server creates an additive `account_names` table. Keep the previous
  persistent SQLite file. Offline names remain local. Initial setup is free, then
  each successful change starts a 30-day cooldown. See [server notes](server/README.md).
- New requests require a nickname. Old card links and seat/ID requests are retired. Requests and reading-room presence reflect
  renames. Sharing XP and joining the ranking remain separate choices.
- The upper-left trophy opens the global and friends leaderboards. Friends now has
  separate list, add and inbox tabs. Accepted friends see an avatar and nickname.
  Levels are opt-in. Ranking rows have separators. Sign out under Settings → Account.
  Requests are accepted, declined or cancelled by stable identity.
- Private game progress is persisted in `game_saves`. Device-only saves remain in place.
  Use Settings to copy an existing local game into an empty account on the same origin.
  The Data panel no longer exports or imports JSON. A stale device cannot overwrite a
  newer save without a choice. Reading timers and device-only cards stay local.
- Validate with Node 24 server and library tests plus Chromium title, public/invite
  accounts and library tests. GitHub Pages serves the static game. The Oracle Node
  service needs the same revision for account changes.

## Chapter dungeons and boss encounters (2026-12-12)

`feature/atlas-battles` starts at development `8e2489c`. It adapts only the rules and tests
from `chatgpt/conquest-combat` at `08355f0`. This supersedes the earlier combat hold.
The translation integration branch, question content and deployment configuration are unchanged.

### Play and storage

- After the title, the [full-screen lodge](docs/field-guide/desktop.png) shows the profile avatar,
  level, XP, title, weapon and cloak. Explore returns to the mounted map. Home returns to
  the lodge. The same tab remembers the current screen. Library, Friends and Settings use
  the existing panels and session logic. Equipment supports title selection and three cosmetic
  cloaks. The [phone layout](docs/field-guide/hub.png) puts navigation below the character.

- [Title](docs/lobby/title.png) and [language](docs/lobby/language.png) menus use native
  selects with pixel frames and gold checkmarks in browsers supporting `appearance: base-select`.
  Other browsers and forced-colors mode keep the system picker. Escape dismisses the open
  list before the surrounding panel. Checkboxes also use a pixel tick.
- Open a book and select **던전 입장**. The profile avatar and a local pixel monster face
  each other in the rune hall. A correct answer casts a spell. A miss triggers a counterattack
  and queues that question at the back. Five distinct correct answers win, three mistakes end
  the attempt. No clock. Study remains available independently of question coverage.
- [Map arrivals](docs/dungeon/arrival.png) sparkle at the camera destination.
  [Dungeon entry](docs/dungeon/entry.png) opens the rune gate over 520 ms and
  [return](docs/dungeon/return.png) closes it over 460 ms. These effects never block input.
  The mobile dungeon test also checks that reduced motion skips the glints.
- Open a field to see its boss, the local island/continent boss and the final boss. Expand a card
  for requirements, missing assignments, book IDs and incomplete chapter numbers. Try **조합론**.
  Defeating its field boss unlocks the island fight. Field prerequisites remain recommendations.
- Every current encounter requires one seal per primary book. The classification v1 candidate
  pools are author-screened shared and synthesis items, without independent mathematical review.
  Reserve a distinct canonical prompt per book by maximum matching, then add unique spares.
  No spare is guaranteed. Once HP reaches zero, only missing seals remain in play.
  Exhausting the deck, leaving or reloading ends the attempt. No checkpoint or background
  timeout cascade. The default is 60 seconds per boss question. The old Settings preference
  is ignored. A one-encounter accessibility option on entry allows 120 seconds.
  Feedback and chapter questions remain untimed.
- Progress v1 gains optional `bossWins`. Unique scoped IDs determine the first-win wallet and
  level bonus. Chapter records, book completion, field XP and prerequisites stay independent.
  Current field/continent/final bonuses are 100/1000/2000 XP. Gold and diamonds are displayed.
  Shop purchases reduce the balance without spending XP. Saves remain local and exportable.
- Each victory, including a replay, rolls once for a source-specific [weapon](docs/lobby/drop.png).
  Chapter replays grant no XP. Equipment is opt-in. A weapon can be owned only once and a single
  equipped weapon increases boss attack from 20. It cannot bypass seals or shorten a chapter.
  Save fields `weapons`, `weapon` and `cloak` are optional. Unknown or unowned items give no bonus.
- Initial tuning uses mean listed chapter XP of primary-field books. Thresholds 25/40/48/55
  give five tiers, with tutorial fields at the first tier. Recommended levels 1/3/6/10/15 are
  advisory. Chapter drop rates are 24/18/12/8/5 percent with attack bonuses 3/6/9/12/15.
  Boss rates are double the corresponding chapter rates. Field, continent and final items
  add 1/2/3 more attack respectively. Continent equipment uses the highest local tier.
- [Dungeon](docs/dungeon/chapter.png) · [Counterattack](docs/dungeon/counter.png) ·
  [Spell](docs/dungeon/magic.png) · [Boss](docs/dungeon/boss.png) ·
  [Island unlock](docs/dungeon/unlocked.png) · [Victory](docs/dungeon/victory.png)

### Lodge notices and review follow-up

- [Equipped lobby](docs/field-guide/new-gear.png) has a left equipment rack, nickname
  and title over the avatar, level below, and news, friends and settings at top right.
  Use a slot to jump to the matching control or press the title to choose one. Gear,
  Explore and Library sit along the bottom edge. The hub test checks control positions
  and wrapping in Korean at 390px and English at [320px](docs/field-guide/compact.png)
  and 1240px, plus keyboard and touch shortcuts.

- The [envelope](docs/field-guide/hub.png) opens [Korean](docs/field-guide/notes.png)
  or [English](docs/field-guide/news-dark.png) notes. Prepend a bilingual entry with a new
  stable ID to `notices` in `site/js/hub.js`. The newest ID becomes the read marker in
  `math-atlas-notice-read-v1` on this browser. No external feed or progress migration.
- The battle explanation holds actions for 350 ms. Wrong chapter answers return at the
  back of the queue with the same question ID and a new correct choice position.
  Boss retreat requires confirmation and keeps the deadline. Completion removal warns
  about XP and regional items. Combat buttons stay in view on short screens.
- Cross-tab storage events refresh progress. A pre-write check refuses a stale change
  when a storage event is still pending. This is localStorage, without a transactional
  guarantee for simultaneous writes. Storage failures keep the session in memory and
  prompt export. No automatic rewrite of existing saves on boot. Invalid purchases are
  skipped individually. Cosmetic changes skip terrain painting.
- Verified the new paths in Chromium with `hub`, `dungeon`, `loot`, `armory`, `pickers`,
  `written-quiz`, `field-guide` and `progress-tabs` (two tabs, simulated quota failure,
  undo cancellation and the 360×640 submit button). Reran `combat`, `questions`,
  `battles` and `relics`. Browser profiles are synthetic. No physical device test.
- Follow-up work includes checking imported victory claims against progress, stronger
  distractors, chapter-specific coverage and synthesis review. Local backups and rankings
  remain self-reported. No cooldown, XP penalty, extra question content or relaxed boss gate.

### Regional equipment and enemies

- **Equipment → Field guide** shows [regional rewards](docs/field-guide/guide.png)
  and [drops](docs/field-guide/drops.png). Original canvas sprites use shared shapes and
  regional palettes. The [equipment sheet](docs/field-guide/equipment.png) covers 156 weapons
  and 40 armors. The [enemy sheet](docs/field-guide/enemies.png) covers four residents per region,
  55 field guardians, nine regional bosses and the final boss.
- Across each region, 1/3/6/10 distinct cleared stages grant 5/10/15/20% armor and 2/4/8/12
  grant weapons with +2/4/6/8 boss attack. These unlocks are derived from current progress,
  including existing saves. Undoing a stage can relock gear. They never spend currency or
  reroll on replay. Existing drop chances and shop prices are unchanged.
- All 72 milestone items are reachable. 125 of 156 weapons have an accessible source
  (51 chapter fields, 36 field bosses, two regional bosses, 36 milestones).
  Locked encounters still have designs. No question or book requirement was waived.
- Ran `relics.test.cjs` over 5,451 stages including chapter zero, and `field-guide.test.cjs`
  in Chromium. Played Stewart 1 and 2, equipped rewards, reloaded, then entered
  [chapter 3](docs/field-guide/bat.png) and a [field encounter](docs/field-guide/spider.png).
  Compared rendered pixels for duplicate icons within each collection.

### Armor, mastery and conquest

- Open **Equipment → Equipment shop** to [buy armor](docs/armory/shop.png) with first-win
  currency. Confirming buys once. Equipping is a separate action in either panel. The
  [lodge](docs/armory/armored-hub.png) and dungeon draw the equipped armor. Cloaks remain cosmetic.
- Initial prices and damage reductions are provisional. One piece affects boss errors and
  timeouts only. At the base penalty of 20 the [Induction vest](docs/armory/defense.png)
  leaves 18 damage. Chapter battles keep three HP and one damage per miss.

| Item | Gold | Diamonds | Reduction | Boss damage taken |
| --- | ---: | ---: | ---: | ---: |
| Induction vest | 300 | 0 | 10% | 18 |
| Vector cuirass | 900 | 0 | 20% | 16 |
| Topology mail | 1,500 | 3 | 30% | 14 |
| Infinity plate | 3,000 | 10 | 40% | 12 |

- Optional v1 fields `purchases` and `armor` hold purchase IDs and the active ID. The
  balance is derived from distinct boss victories less distinct valid purchases. Keep old
  prices tied to their IDs. Allocate a new ID for a changed price. Unsupported items and
  unfunded purchases cannot provide armor. Imported balances are ignored. These local
  saves are self-reported, with no server validation.
- [Regional mastery](docs/armory/mastery.png) uses the existing combat rules once per
  distinct field boss. The equipped chapter, field or continent weapon uses its home
  region even when fighting elsewhere. A bare character and the final weapon have no
  regional bonus. Base critical chance is 5% with a 1.5 multiplier. The first Combinatorics
  victory lifts the chance to 8% with a Combinatorics weapon. Rematches grant no mastery.
- A [field crown](docs/armory/field-crown.png) reveals the terrain even when the recommended
  study prerequisites are pending. [Continent and island crowns](docs/armory/island-crown.png)
  use their own victories. The [field list](docs/armory/conquest-list.png) reports both
  counts. Map labels retain tap-to-zoom. Conquest changes no study requirement or book record.

### Content handoff

Run `node tools/audit-battles.cjs` for JSON with question IDs and every affected book/chapter,
plus missing boss assignments by scope. The live loaders take precedence over earlier totals.

- Of 5,451 chapters, 2,054 have banks. 1,952 support combat, 102 have four questions and 3,397
  have no bank. The 25 short pools all start with `ap.` and need at least one distinct original
  question each, with classification and kind metadata. No repeated questions were added.
- 36/55 field bosses have full allocations. Locked field keys are `basic-analysis`, `finite-groups`,
  `rings`, `homological`, `category`, `complex`, `diff-top`, `diff-geom`, `rep-finite`,
  `rep-general`, `elem-nt`, `functional`, `calculus`, `proofs`, `discrete`, `ode`, `prob-intro`,
  `classical-ode` and `geom-top`.
- Combinatorics Island and Applied Mathematics have full decks after their field victories.
  Missing allocations elsewhere are Foundations 2, Algebra 5, Representation Theory 3,
  Analysis 6, Geometry & Topology 10, Number Theory 1 and Tutorial Island 25.
- Final requires all 435 books cleared and a complete allocation. Currently 48 books lack
  candidates, including the three unscored entries `silver`, `weil`, `cartan`. Four additional
  books cannot receive distinct prompts in the current matching. No scope exceptions.

### Local verification

Bundled pinned KaTeX 0.19.1 with `node tools/vendor_katex.mjs`. Ran
`node site/tests/<name>.test.cjs` for `combat`, `battles`, `questions`, `study`, `math-text`,
`katex`, `written-quiz`, `question-banks` (10/10), `settings` (desktop and mobile),
`site` (64/64), `title` (58/58), `hub`, `loot`, `pickers`, `armory` and `dungeon`. The picker test
checks touch and keyboard selection, the checkmark sprite, Escape and [dark mode](docs/lobby/language-dark.png). Browser tests used Playwright with local Chromium and synthetic
profiles. Static page tests used `ATLAS_TEST_URL=http://127.0.0.1:34880/index.html` served by
`python3 -m http.server 34880 --bind 127.0.0.1 --directory site`. Set `SHOTS` for dungeon captures.

The mobile viewport test plays Stewart 1, checks a short pool, forces one boss timeout by
advancing the browser clock, selects extra time for one encounter, defeats the Combinatorics field twice and
the island once, then reloads at 1,115 XP. All covered encounter decks run in pure tests.
The final victory test uses a separate one-book fixture. The actual final remains locked.
The loot browser test forces a drop, checks zero replay XP, equips the weapon and cloak, reloads,
checks real boss damage and verifies the [tutorial notice](docs/lobby/equipped.png) at 390px.
The armory browser test seeds synthetic victories and checks a cancelled purchase, a confirmed
purchase, persistence, a real wrong answer at 82 HP, map crown navigation and unequipping in
English dark mode at 320px and 200% UI scale. The dungeon test verifies the first mastery
notice and its absence on rematch. Pure tests cover every armor tier, invalid imports, regional
mastery, timeout mitigation, chance boundaries and progression for every source. The cloud browser
blocked file URLs, so static checks used the loopback copy. No physical phone, Safari, live
data or deployment was used.

## Startup

The initial loading layer owns the screen until the game has rendered. Native progress follows
completed work, including the async world generator. The synchronous generator is used by the
existing map and catalog checks. Run `site/tests/loading.test.cjs` to verify startup in Chromium.

## Title screen

A new tab opens on a title screen with sign-in, shown before the catalog loads, while the map is
generated behind it. See "Title screen" in `site/README.md`. Run `site/tests/title.test.cjs`.
Verified in headless Chromium (synthetic accounts, in-memory server): title 42/42, server 20/20,
accounts public/invite, friend links, loading, settings, study, questions, world, library 45/45.
`site.test.cjs` still stops at the existing "Coast is visible" navigation check, as it does on
`development`. Not verified: real phones, Safari and Firefox, and the live Oracle server.

## Friends by username and the level ranking

On a server page the friends panel connects at once: add friends by username, opt-in level sharing
that follows progress, and friends / everyone rankings. Settings show the account and sign out,
which returns to the title screen. Sign-up checks whether a username is free. See
`server/README.md` ("Level sharing and the ranking"). Branch `claude/friends-ranking`, built on
`claude/login-screen`.

"Remember me" on the title sign-in (on by default) keeps the username on the device and the
session cookie for 30 days; off, the username is forgotten and the cookie ends with the browser
session (the server drops it after 24 hours). The page never stores passwords.

## Study-time XP

Library study time earns level XP: 1 XP per 6 minutes, at most 12 hours (120 XP) per local day.
`progress.study` keeps the capped minutes per day (`game.recordStudy`, `game.studyXP`), so export,
import and the shared level include it. It adds to level and total XP only; field XP, unlocks and
quests still come from chapters. The library desk shows today's study XP against the limit.
Checks: `site/tests/study.test.cjs` (cap, rounding, clamped imports), `library.test.cjs` 52/52
(a synthetic 13-hour day gives 120 XP, nothing more after the cap), title 58/58, server 11/11,
accounts public/invite. Study time is a self-reported local record (the timer does not verify
focus); with per-device progress, the shared level reflects the device that changed last.

## Map visits and friend links

A map visit stores the continent ID in `math-atlas-last-continent-v1`. Label targets use the
bounds drawn on the canvas. Touch double taps zoom about the pointer. Hosted friend-card links
open a local preview and require acceptance. See `site/README.md` for the controls.

## Player settings

The toolbar gear switches the interface language and map theme. The settings use their own
local storage key, separate from progress, player identifiers, and friend cards. Korean and
the system theme are the defaults. Quiz prompts and source-edition book data keep their authored
language. Public registration uses the separate account server described in `server/README.md`.

## Standalone repository

The development branch carries the history of the `math-book-atlas/` directory from
`lunarjg/Play` through `908dfb6`. Paths below that mention this directory are relative
to the old repository. Work at the root here. See the README for the Pages deployment
and the separate account server. Keep tests synthetic and commit on a development branch.

# Handoff: status and next steps

## Release without study-time XP (2026-12-11)

Owner requested release of the rest of site-update while holding study-time XP because MA-10 can overwrite newer chapter progress from another tab. This release preserves the library timer and local log, removes automatic XP writes from main/library, excludes study XP from levels and rankings, and hides XP reward UI. Preview study metadata is retained in backups; the dormant helpers are not invoked by the app. The original PR #8 retains the full study-XP implementation and tests for future development. Release CI still runs study-xp.test.cjs, now testing absence of XP and HTTP two-tab data integrity. The existing site reload test uses page-based fixture seeding (PR #7 approach), without dropping assertions. Do not merge PR #8 as-is; MA-10 must be fixed and validated before enabling XP. Existing manual multi-tab whole-progress writes are not redesigned here.

## Independent review of site-update: read docs/SITE_UPDATE_INDEPENDENT_REVIEW.md first

Second independent review of `ec09fea`: P0 core changes confirmed, but MA-03 has follow-ups MA-08 (library XP display uses raw log) and MA-09 (conditional legacy-preview double credit). Study unit logic passed 19 assertions in an isolated JS harness; native CI not verified. No merge/deploy; see review document.

The independent review of `c7ffa49` and the status of every item are in
`docs/SITE_UPDATE_INDEPENDENT_REVIEW.md`. Fixed on `claude/site-update`: MA-01 (rankings now say
scores are self-reported; a server-verified ranking is not built), MA-03 (study log credit vs
reset/import), MA-06 (same "remember me" in both sign-in forms; server default is not remembered),
MA-07 (late automatic profile updates cannot recreate a revoked profile). Still open: MA-02
(midnight split), MA-04 (definition-first / kind mix in multi-topic chapters), MA-05 (study day
validation), PR #1 commit `8079d27` (100 questions not yet integrated; do not close PR #1), and the
Oracle `setup.sh` issues (separate branch). Not merged; a second independent review is planned.

## Site update branch (claude/site-update, 2026-12-11)

`claude/site-update` = `claude/friends-ranking` (title screen, friends by username, level ranking,
sign-out, "remember me", study-time XP) merged with `claude/question-banks` (PR 1 banks in the
game). Ready for review into `development`; not merged. Full run in headless Chromium with
synthetic accounts and progress, all passed: questions, written-quiz, study, server 11 + library
tests, world, loading, settings, friend links, accounts public and invite, title 58/58,
question-banks 10/10, library 52/52, site 64/64 (the "Coast is visible" check, which fails
intermittently on `development`, passed in this run). Not verified: real phones, Safari, Firefox,
the GitHub Pages build of this branch, and the Oracle server, which needs a redeploy from the
merged branch for the account features.

## Question banks in the game (claude/question-banks, 2026-12-11)

Branch `claude/question-banks` = `chatgpt/topic-banks` at `7ae420e` (PR 1) plus three commits. It
does not include `chatgpt/conquest-combat`: boss battles are on hold at the user's request
(2026-12-11). An unfinished boss-deck draft is not committed anywhere.

- Integrated bank version: `7ae420e`. In the page: 4,756 registered question IDs (4,609 distinct
  prompts), 2,012 of 5,451 chapters playable in all 432 scored books, 641 written answers. Every
  ID is classified in `boss-classification.js` (3,188 chapter-only, 1,175 shared, 246 synthesis
  distinct prompts). Roles and kinds are author screening; no question here has had an
  independent mathematical review.
- Chapter rounds take one question per mapped topic, then fill the slots with unseen questions
  of new kinds (definition, theorem, calculation, application, counterexample), with a standard
  definition when the chapter has an unseen one. 964 authored kinds come from the review files
  through `tools/question_kinds.py` → `site/questions/question-kinds.js`; the other 3,792 get a
  kind inferred from their wording in `MA.challenge.kindOf` (a mix heuristic, not a label).
- Choices are shuffled per round (existing). After submitting, the review shows every question
  with the answer given, the correct answer and the explanation, passed or not.
- Adding a bank: drop the data file into `site/questions/`, list it in `index.html` before
  `question-kinds.js` and `boss-classification.js`, classify its IDs, and rerun
  `tools/question_kinds.py` if it has a types file. `questions.test.cjs` fails when a file is not
  listed or an ID is unclassified; unclassified IDs can never be boss candidates.
- Tests (headless Chromium, synthetic progress): questions (all assertions), written-quiz,
  question-banks 10/10 (plays a tutorial, written, definition, applied and chapter-depth chapter
  through the book panel), library, world, settings, friend-links, accounts, server, study:
  pass. `loading.test.cjs` failed once while other suites ran at the same time and passed twice
  alone. `site.test.cjs` passes every quiz check and then stops at the existing "Coast is
  visible" navigation check, as on `development`.
- Not done: mathematical review; KaTeX rendering of formulas (Task 02); boss battles.

## 300-question chapter-depth expansion

Added 300 distinct original questions across 30 topics and 51 previously unbanked chapters in 21 books. Types: 120 standard definitions/characterizations, 60 theorem recall, 90 exercises, 30 applications. 40 new written answers. Provisional roles: 180 chapter-only, 99 shared, 21 synthesis. All 300 assigned; exact-text duplicate screening against prior questions passed; prior mappings and IDs preserved.

Totals: 4,605 distinct assigned prompts, 2,012/5,451 chapters, 432 playable books, 641 written answers, 1,421 distinct assigned boss candidates (1,175 shared + 246 synthesis). 387 books and 54/55 fields have provisional candidates. Continent allocation counts remain unchanged; chapter coverage is selective, not mastery.

Repository question-test logic passed 77,978 assertions in isolated JavaScript with require/assert shim plus 1,120 explicit grading checks. Native CI and independent mathematical/editorial review pending. See docs/chapter-depth-2-types.json. New loaders: exp-chapter-depth-2.js and exp-chapter-depth-3.js. No merge/deployment.



## Question-bank PR #1 — chapter coverage expansion

155 new original problems in 26 topics, 77 standard definitions/characterizations, 21 exact written answers. 115 new chapter mappings (50 with newly authored pool, 65 existing-topic reuse) in 36 books. Total 4305 assigned distinct prompts, 1961/5451 playable chapters, 432 playable books, 601 written answers. Existing chapter mappings preserved; no merge or deployment. 73878 isolated repository test assertions plus 578 explicit grading checks passed. Native CI and independent mathematical/editorial review pending. See docs/chapter-depth-review.json.


## Question-bank PR #1 — 509-question expansion

509 additional original problems: 196 standard definitions and characterizations, 64 theorem recall, 186 calculations/short exercises, 63 applications. 64 new topics, 205 new chapter mappings, 105 written answers. Total: 4,150 distinct assigned prompts, 1,846 playable chapters, 432 playable books (all catalog books with stages), 580 written answers. 387 books and 54/55 fields have provisional boss candidates. Roles: 261 chapter-only, 185 shared, 63 synthesis. Repository test logic passed 71043 isolated-JS assertions; 1826 extra grading checks passed. Three exact duplicate drafts excluded. Native CI and independent math review pending. Existing chapter mappings and stable IDs unchanged. No merge or deployment. See docs/core-concepts-review.json and docs/BOSS_QUESTION_CLASSIFICATION.md.


## Question-bank PR #1 — 660-question expansion

Added 660 questions (270 analysis, 280 structure, 110 standard definitions/foundational characterizations), 77 topics, 327 previously unmapped chapters, 101 written answers. Total 3641 assigned distinct prompts, 1641 playable chapters, 353 playable books, 475 written answers. New roles: 233 chapter-only, 376 shared, 51 synthesis. All dedicated definitions are chapter-only, independent of particular textbook terminology. Existing assignments unchanged; all 660 assigned. Repository question test passed 63113 assertions in isolated JS; native CI and independent mathematical review pending. No deployment or merge. See docs/BOSS_QUESTION_CLASSIFICATION.md.


## Question-bank PR #1 — applied expansion (2026-12-11)

Draft `chatgpt/topic-banks`, parent `5957842`. See [applied bank handoff](docs/APPLIED_BANK_HANDOFF.md). Added 100 original questions, 25 topics, 102 previously unmapped chapters and 55 written-answer IDs. Total: 2,981 distinct assigned prompts, 1,314 chapters, 232 playable books, 374 written answers. Candidate matching: Applied Mathematics 36/36 books and Combinatorics 8/8; both remain independently unreviewed and not combat-ready. 42,863 isolated JS checks passed using actual banks/catalog; native CI and independent mathematical review pending. No development merge.

Last updated: 2026-12-11 (independent review recorded in `docs/SITE_UPDATE_INDEPENDENT_REVIEW.md`, P0 MA-01/03/06/07 and MA-08 fixed, MA-09 and P1 open, CI runs accounts/title/settings/friend-links/world/site too (loading.test is intermittent, also on development, so not in CI); PR to development opened for CI, not merged; `claude/site-update` combines `claude/friends-ranking` — title screen, friends by username, level ranking, sign-out, "remember me", study-time XP — with `claude/question-banks` — the PR 1 question banks in the game; none merged; before that: shared study library, merged as PR 5; before that: chapter challenges, weighted geography and Combinatorics Island). Update this file whenever you stop working.

## Current website

- The map has seven continents and two islands. The combinatorics field and its eight books moved
  from Foundations onto Combinatorics Island. Discrete Mathematics stays on Tutorial Island.
  Concrete Mathematics now leads to Stanley, in addition to the existing road to Flajolet–Sedgewick.
- Book territory scales with chapter count, XP and curriculum links. Outgoing prerequisite links
  carry the most weight. A field's era scales book radius from 1.00 (mid-20th century) to 1.30
  (ancient). Select a settlement to see the boundary of its patch of land.
- Chapters with banks require a perfect two- or three-question attempt to clear. Missing banks are
  marked in the chapter list. Previous saved XP, chapter ids and exports retain their format.
  Run `node site/tests/questions.test.cjs` to see current coverage. Full tutorial coverage includes
  35 primary-field books plus five books cross-listed in tutorial fields (40 books, 523 chapters).
  All 119 chapters of the eight combinatorics books and all six Pugh chapters also have banks.
  West belongs to both selections. Across the catalog, 48 books have playable challenges for
  all 640 of their chapters, with 1,645 distinct question prompts. The remaining scored chapters
  await authoring.
- Account software is in `server/` (Node 24, persistent SQLite) and the online part of
  the friends panel. Public hosting requires an HTTPS origin and a persistent volume. The
  previously published private Claude artifact is a separate build. A share code still works
  offline. Chapter progress stays on the device, and server friends see only a player's explicitly
  shared nickname, title, level and total XP.

- Signup on the ordinary site URL is public by default. Set `ATLAS_REGISTRATION=invite` and restart
  to require invitations. Run `node server/index.mjs invite` on the host
  using the running server's database and canonical origin. Invites expire after seven days.
  A successful signup consumes one invite atomically. Existing accounts use the usual login.

## Verification of this website build

- Catalog build, all chapter bank checks, synthetic map geometry checks, and actual island membership
  passed. The complete site served by the Node application passed 62 desktop/mobile Chromium checks.
- Eight server integration tests passed, including invite expiry, simultaneous redemption and persistence across restart. Two isolated Chromium
  sessions passed signup, login, friendship transitions and profile sharing/revocation. The production
  Docker image built and answered its health endpoint.
- The standalone offline HTML was tested from a local HTTP server with zero auxiliary requests, on
  desktop and mobile Chromium. The Cloud browser blocks direct file navigation by policy.
  Public HTTPS deployment and physical phone testing are still pending.

## Earlier planner verification

- Website baseline `ac3b013`. A clean catalog rebuild produced the totals below. All staged books
  already have scores and roads. The user confirmed that `weil` should stay on hold until its title
  is identified. Silverman and Cartan still need complete chapter lists.
- App baseline `65730dc`, tested with synthetic data on Linux. Swift Core (using a Combine shim)
  passed 110 checks, the phone passed 26, and the release ZIP passed 3. The embedded 178-book phone
  catalog matched the Mac catalog on that branch.
- In mobile Chromium, logging 25 minutes on the synthetic Jones Polynomial project and completing
  one item earned 15 XP in the desktop core. Re-importing the queue after restart kept it at 15.
  Marking a second item complete on the phone while cancelling it on the desktop kept it cancelled
  and showed “Status changed on Mac” with the item name. Both queues emptied after acknowledgement.
  The same checks passed with the packaged Apps Script and a simulated Drive transport, including
  loss of the server reply before a retry. Real macOS, Android and Google Drive remain untested
  in this run.

## Done

- **Data**: 435 books, 432 with chapter XP (5,451 stages, 245,557 XP), 55 fields in 5 eras,
  550 roads (none held), 55 unlock rules, 357 quests (none held). Still without chapters: `silver`
  (Silverman, *Complex Variables*), `weil` (title unclear), `cartan` (*Differential Calculus*) — only
  partial TOCs found. `weil` is also the only book without a road.
- **additions-5** (2026-12-10): 201 staged books scored (2,753 chapters, 121,213 XP), including the
  36 tutorial-island books (482 chapters, 9,793 XP; 10–30 XP per chapter). Category lines added.
  Label fixes noted in each book's notes: `apostol-c1` intro parts 2–4 merged into stage 0,
  `polya` Part Ia–Ic merged into Part I, `engelking` intro relabelled 0. Nine of the staging files it
  used were still untracked when scored (bbi-metric, bridson-haefliger, davenport-mnt, egno-tensor,
  gromov-metric, heinonen-metric, iwaniec-kowalski, papadopoulos-metric, sontag-mct).
- **additions-6** (2026-12-10): the last 56 staged books (operator-alg, geom-top, spectral incl.
  Reed–Simon I–IV, statistics, symplectic, numerical, quantum-alg, logic, …), 624 chapters, 31,480 XP.
  `reed-simon-3` is one heavy stage (XI, 90 XP).
- **Roads for additions-5/-6** (2026-12-10): 298 roads (243 next, 43 prereq, 12 bridge) at the end of
  `data/roads.txt`, grouped by field: study order inside each field, tutorial books into the core fields,
  a few bridges. Every staged file in `data/staging/toc/` is now scored.
- **List page** `index.html`: search (title, author, field, chapter titles), field chips, per-book
  stages, roads in/out with links, era and unlock condition per field.
- **Mac/phone app** (branch `winter-planner`, last checked `65730dc`): renamed to Math Atlas for users
  (bundle id, storage and sync names unchanged); catalog-linked projects lock per-chapter XP; Atlas map
  home on Mac; pixel Atlas on the phone; roads, eras, unlocks, quests and next-challenge logic in Core.
  Linux checks: Core 110/110, phone `test-mobile.mjs` 26/26 (with `Tests/mobile-fixture.json`).
  **Not verified**: SwiftUI build and screens on a real Mac, Android device, Google Drive sync.
  The phone quests UI is marked partial.

## In progress

- **Website** `site/` (the user's current priority: "처음에는 일단 사이트로 구현해보자"). See `site/README.md`.
  - **Working (covered by `site/tests/site.test.cjs`)**:
    - Full-screen canvas map with no page scroll. Zoom by wheel (anchored at the cursor), pinch,
      buttons and keys; pan by drag and arrows; fit with `0`. The zoom snaps to whole device pixels.
    - Level of detail: continents and field names when far, field names (plus requirement and
      "곧 도착" plaques) in the middle, author/title labels and mini cover banners when near.
      Plaques do not overlap each other or the HUD; the fit view keeps clear of the HUD.
    - Deterministic world: 7 continents (Foundations, Algebra, Representations, Analysis,
      Geometry & Topology, Number Theory, Applied Mathematics) plus **Tutorial Island** and **Combinatorics Island**.
      All 55 fields are placed; empty fields show a building site and a "곧 도착" plaque.
      The map has coasts, shallows and waves, lakes, rivers, hills, mountains, forests, province
      borders, bridges and ferries, settlements in their era's style, frame, cartouche, compass,
      scale bar, ships and a sea serpent.
    - Status on the map: cleared books get a flag, in-progress books a bobbing marker (still under
      reduced motion), the road ahead is red and gold, and locked fields sit under fog with a padlock,
      signpost and requirement plaque.
    - Pixel 9-slice HUD (level, XP bar, title, short "다음:" challenge). Panels: book (stages
      list, Start / next-chapter challenge, roads in/out with authors), field (era, requirement
      bars, rank, suggestions, books), quest log (tutorial checklist, next challenges, quests,
      per-field ranks and special titles collapsed, title picker grouped by kind), bookshelf, field
      list fallback, data (export/import/reset).
    - Toasts: +XP, level up, unlock, quest/rank/title, "권장 선행 미충족" once per locked field.
      Also search (books, authors, chapter titles, fields), road tooltip, minimap.
    - Progress in localStorage. XP is locked at clear time and earned once. `last` remembers the last
      book touched, so a returning player starts in that region; a new player starts on the Tutorial
      Island with the tutorial card (skippable).
    - Phone (390×844): bottom sheets, 44px toolbar targets, compact tutorial card. Dark mode uses the
      night palette.
    - Covers: `covers/<id>.png` when listed, else procedural covers; gold check and ribbon overlays.
  - **Parchment look (2026-12-10)**: the user asked for a map like an old medieval map on brown paper.
    - Paper grain, stains and a fold.
    - Ink coastlines with hachures and ripple lines.
    - Portolan rhumb lines from two compass roses with a fleur-de-lis.
    - Molehill mountains, ink trees and hatched lakes.
    - Province borders hand-tinted by era.
    - Settlements: unexplored ones in faint pencil, red pennants for cleared books, red pins for books
      in progress.
    - Locked fields: terra incognita with a dragon, a wax seal and a red requirement ribbon.
    - Labels as ribbon and halo text; parchment UI with wax-seal buttons; candle-lit dark mode.
    - A repeating sea-paper tile fills the screen beyond the map at every zoom, so the far view has no
      empty background, and the screen edge looks worn.
  - **Artifact host**: the site is published as a private Claude artifact.
    - In-page dialogs instead of `confirm()`.
    - Progress copy to the clipboard, with a select-to-copy fallback.
    - Import from a file or from pasted text.
    - No remote fetch; friend codes are copy/paste only.
    - `<meta name="claude:search">` follows `<title>`.
  - **Friends** (`js/friends.js`, see `site/README.md`):
    - Local profile and share codes (`MA1.`).
    - Strict validation; compare view; map pennants and footprints (toggle per friend); friends on the
      book panel.
    - Social titles; export and reset include friends.
    - **No live sync**: codes must be re-shared to update. A backend option is future work.
  - Previous run: `site/tests/site.test.cjs` passed 57/57 in Chromium over localhost after adding an
    offline compass favicon. Desktop and phone layouts used synthetic progress. See `site/README.md`
    for the server URL and browser executable options.
  - **Not verified**:
    - Safari/Firefox and real phones (only Chromium with phone emulation).
    - Screen reader output (aria labels and the list fallback exist but were not tried with VoiceOver
      or NVDA).
    - Trackpad pinch on macOS (handled as ctrl+wheel, not tried on a device).
  - **Known gaps / ideas**:
    - Settlement sprites are 16×14 (towers and huts smaller), not 24px.
    - Labels are skipped rather than moved when they collide.
    - Night map is quite dark at the far zoom.
    - The base map is regenerated on every load (about 2 s in Chromium).
- **Pixel covers**: 140 books have a pixelated real cover (`site/covers/`, sources in `data/covers.csv`);
  Dummit–Foote uses the 3rd-edition cover the user supplied. Covers too plain to recognise (bare cloth
  bindings) are skipped automatically and get the site's drawn cover. The user said the icons need not
  match the exact edition, so no per-book review is needed; fix only covers that are clearly wrong.

## Tutorial island and titles (added 2026-12-09)

- User: "칭호도 더 늘려보고, 미적분학, 이산수학 등 교양서적도 추가하자. 약간 튜토리얼 느낌".
- New tutorial fields (open from the start): calculus, proofs, discrete, ode, prob-intro.
- Titles: 5 rank titles per field (입문자 → 정복자), one special title per field, more quests,
  and a 6-step tutorial quest chain. 215 quests generated; 9 held until tutorial books are scored.
- Done 2026-12-10: the intro books below are scored in additions-5. Was: research agent collecting TOCs for intro books (Stewart, Spivak, Apostol, Strang,
  OpenStax, Velleman, Hammack, Rosen, Epp, Concrete Mathematics, Boyce–DiPrima, Ross, Blitzstein–Hwang …)
  into `data/staging/toc/`. Then: score them (intro chapters mostly 10–25 XP), add roads from the
  tutorial island to the core fields, and make linear algebra / basic analysis / elementary number
  theory / set theory recommend tutorial XP first (soft locks).

## arXiv field expansion (added 2026-12-09)

- User: "전공 서적도 더 서칭해보고 없는 책들 더 채워" with the arXiv math category list.
- 18 new fields added (categories.txt, unlocks.txt with soft unlocks and special titles):
  classical-ode, combinatorics, dynamical, general-math, history, info-theory, logic, math-phys,
  metric-geom, analytic-nt, numerical, operator-alg, optimization, quantum-alg, spectral, statistics,
  symplectic, geom-top. arXiv categories already covered map to existing keys (AG→alg-geom,
  AT→alg-top, AP→pde, CT→category, AC→commutative, CV→complex/scv/riemann-surfaces, DG→diff-geom,
  FA→functional, GN→point-set, GR→group-theory/finite-groups, KT→k-theory/homological,
  NT→elem-nt/alg-nt/modular/analytic-nt, PR→probability, RT→rep-*, RA→rings).
- The new-field and tutorial batches were scored in additions-5 and additions-6. Their roads are in
  `data/roads.txt`. Revisit field unlock thresholds after observing real use.

## Online hosting (added 2026-12-10)

- The website is published as a **private Claude artifact** (owner-only until the user shares it from claude.ai):
  slug `36bf53e5-8562-47ce-a95c-c63c248e8d01`, https://claude.ai/artifact/7m77oPH9tSFKozevGRYoqr .
  Version 3 (2026-12-10) = world-continent layout + friends + host fixes, commit `4628dc7`. Version 2 = parchment map, commit `bc093c7`, plus the meta tag. Version 1 was commit `b285d02` (last version passing `site.test.cjs`, before the parchment restyle),
  with `<meta name="claude:search">` added and `tests/`, `README.md` left out.
- Republish: copy `site/` without `tests/` and `README.md`, then `publish_files` with slug and base_version
  (`mode: "replace"` if files were removed). Only the artifact's owner account can publish; Codex cannot.
- Artifact host limits: no alert/confirm/prompt, no downloads (offer a Copy button), only plain `#name`
  hashes (friend codes = copy/paste), no remote fetch, localStorage per viewer and browser.
- Custom domain: Claude/Codex cannot buy one. Options if the user wants it: GitHub Pages or Cloudflare Pages
  from `site/`, plus the user's own domain via DNS (needs the user's account and payment).

## World layout (added 2026-12-10)

`site/js/world.js` places provinces like a world map (`placeWorld`): a small deterministic force layout.
- Closeness of fields = hand-made `NEAR` table (weights 1–4) + roads between books of two fields + books listed
  under two fields (`affinity`). Edit `NEAR` to move fields; every new field should get a few `NEAR` pairs.
- Provinces cling to their continent; each continent is anchored near its start point (`sx`, `sy` in `AREAS`);
  related fields pull together (weaker across seas, so bridging fields sit on facing coasts).
- Sea between continents: 120/150/190/250 art px for continent closeness ≥6/≥3/≥1/0.
- Continent titles: `c.label` (above or below, whichever covers less land), used in `view.js`.

## Next

1. Connect the Node service to a persistent public HTTPS host for open registration.
   Collect map and challenge feedback from desktop and phone players and extend the remaining banks.
2. Covers: replace only ones the user points out as clearly wrong (exact editions not needed).
3. Tune unlock thresholds and quest conditions after real use.
4. Score `silver` and `cartan` once full TOCs are found. Keep `weil` unscored until identified.
5. Later (user's plan): bring the website's map/UI back into the phone and Mac apps.

### 추가 예정 분야

- [ ] 그래프이론 (Graph Theory)
- [ ] 대수조합 (Algebraic Combinatorics)
- [ ] 확률조합 (Probabilistic Combinatorics)
- [ ] 극단조합 (Extremal Combinatorics)

### 전직 아이디어

입문자 → 학사 → 석사 → 박사 → 교수 → 테뉴어

단계별 전직 조건은 추후 결정한다.

### 공부하기 모드 (Task 08) — implemented on `claude/shared-library`, awaiting review

Branch `claude/shared-library` from `development` @ `c1d6ba5` (Claude Code). Not merged; ChatGPT reviews.
Design, API, privacy and known issues: `docs/LIBRARY.md`. Screenshots: `docs/library/`.

- Each chapter of a scored book has **공부하기**. It opens a pixel-art reading room (desks, chairs,
  shelves, windows, candles, plank floor, existing avatars, Galmuri), with pan/zoom/pinch.
- Signed in on the account server: one shared room (`main`, 24 seats). The server assigns a random vacant
  seat atomically in SQLite (`server/library.mjs`), pushes the room over SSE, and frees seats on leave,
  lease expiry (45 s without heartbeat) or 30 s after the event stream drops. Refresh keeps the seat; a
  second window of the same account takes the seat over and the first stops timing.
- Offline (`file://`, Pages without a server, signed out, server unreachable, room full, or by choice):
  personal room with only the player; nobody is invented.
- Timer (`site/js/study.js`): pause/resume/finish, daily and per-book totals, refresh recovery. Study
  time grants no XP and is labelled as a session record, not verified focus.
- Sharing is opt-in by a notice on first shared entry; book/chapter and level can be hidden; library
  friend requests are off by default. Presence never contains usernames, ids or notes.

Verification (Linux container, Chromium headless, Node 24.22.3, synthetic accounts only):

```bash
node --test server/library.test.mjs                 # 11/11 (run 3×)
node --test server/server.test.mjs                  # 8/8
NODE_PATH=$(npm root -g) node site/tests/library.test.cjs   # 45/45 (file:// + 4 accounts, desktop and phone emulation)
```

Regression on this branch: questions, world, site (served over HTTP: 63/63), loading, settings,
friend-links, accounts (public and invite) all passed. `site.test.cjs` from `file://` failed once on
"progress survives a reload" (685 vs 740); the same check also fails intermittently on unchanged
`development` (1 of 3 runs), so it predates this branch and is still open.

Not verified: real phones, Safari/iOS, Firefox, a real HTTPS reverse proxy (SSE buffering), and more
than four simultaneous browsers. Study log is not yet in export/import/reset.
CI note: `tools/test_ci.sh` on `chatgpt/ci-deploy-gate` discovers `site/tests/library.test.cjs`
automatically but runs only `server/server.test.mjs`; add `server/library.test.mjs` when both land.

## Open questions for the user (app)

- Should a "refresh XP from catalog" action exist for already-linked books?
- When a project switches to a different book, should completed chapters be cleared?
- Should the phone page size (now large because the catalog is embedded) be reduced by loading the
  catalog separately?

Release bank integration: copied the 100 depth-4 questions and authored types from PR #1 `8079d27`, regenerated kinds and boss coverage against this release. Keep PR #1 open as requested; this copy does not merge that branch. No boss combat is enabled.

## KaTeX integration (2026-12-11)
Explicit inline `\\( ... \\)` and display `\\[ ... \\]` use KaTeX 0.19.1; the existing Unicode renderer is retained for unconverted material. Build-time vendor script verifies SHA-512 of the npm tarball, copies JS/CSS/fonts/license; Pages and Docker serve only local assets. No runtime CDN. Offline source checkout requires the one-time bundle step. Full-bank explicit-TeX check added. Rendering failure falls back to literal text; CI rejects malformed explicit formulas. Existing questions have not all been converted or mathematically reviewed. npm DNS was unavailable in the editing environment; native KaTeX/Chromium and package integrity remain to be verified in CI. PR #10 has overlapping UI display work and must be reconciled before merge.

### Existing-bank formula migration pass (2026-12-11)
All 4,856 existing IDs scanned via the actual challenge registration code in two isolated batches. First-pass source parity: 27,186 fields, 5,189 converted span occurrences including repeated answer fields, 1,898 questions touched; zero reconstruction errors. Authored Galois expressions plus conservative single-base script and blackboard conversions; projective-space atom handling, canonical written-answer rendering and cyclic-group notation clarification added. Original records, choices, IDs, XP and grading retained. Not all mathematical expressions are migrated: ambiguous multi-token formulas stay legacy pending manual review. Full actual KaTeX parse and Chromium checks in CI, not locally verified. Counts precede final projective/written-answer refinements. PR #13 new questions not in this branch; common renderer will apply after integration.

### Second formula migration pass (2026-12-11)
Added 176 explicitly reviewed compound formula strings, with exact raw-span and KaTeX parse fixtures. Algebra priority: quotients, homomorphisms, direct products/sums, field and ring notation, linear/module expressions; plus representative contour integrals and homology notation. Isolated raw-to-TeX fixtures 176/176 passed. No question or grading values edited. Native KaTeX CI from initial integration succeeded (48735437220); full second-pass bank parsing and browser checks pending. Unconverted expressions still need manual review.

### Third residual pass (2026-12-11)
Reviewed 127 additional exact expressions from residual candidate examples, chiefly algebra and analysis. Raw-span fixtures 127/127 passed in isolated JS. Previous complete KaTeX CI 48737535191 succeeded. The remaining-candidate inventory is not an independent mathematical proof/answer review.

### Residual audit snapshot (2026-12-11)
All 4,856 registered IDs and 27,186 fields checked against baseline 5593c2c and converter 20158a4. All 1,023 prior heuristic candidates accounted for: 341 no longer match, 682 still match. 13,268 correct/distractor grading contract checks, zero parity or grade-contract errors. Three machine-readable files docs/math-migration-audit-{1,2,3}.json preserve exact per-ID residuals; matching does NOT imply an erroneous formula, and absence does NOT establish mathematical correctness. In subsequent targeted source review, found integrating-factor distractor eˣ² had been flattened as e^{x2}; explicitly render e^{x^2} to distinguish it from e^{2x}. Also corrected ODE explanation: solution components tend to zero, not necessarily decrease (negative initial values). Audit counts are a pre-fix snapshot. Full independent mathematical review is still incomplete; no deployment.

### Targeted advanced algebra content review (2026-12-11)
Read 197 records across selected representation, Galois, Hopf, category, commutative algebra, K-theory and related topics (including normal families). 9 wording/hypothesis/distractor amendments; all IDs retained. 2311 isolated grading contract checks across four edited bank files passed. This is a targeted self-review, not independent review of all residual candidates. PR #13 separately self-reviewed all 102 newly authored records.

### Full remaining-candidate content self-review (2026-12-11)
All 682 IDs marked residual-symbols in the three audit snapshots were read in full (prompt, answer, distractors, explanation; exact duplicate legacy records grouped). 33 further amendments to question hypotheses/wording and explanations, no ID or numeric expected-answer changes. After edits, all 4,856 registrations and 13,268 grading-contract checks passed in isolated batches. Per-ID status in docs/residual-math-content-review.json. Scope is the 682 residual candidates only; neither independent mathematical certification of all 4,856 questions nor full explicit LaTeX migration or English translation is complete. Native CI pending; no merge or deployment.
