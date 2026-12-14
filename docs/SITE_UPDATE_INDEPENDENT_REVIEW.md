# Independent review of `claude/site-update` and follow-up status

Read this file to continue the review work. It records the independent review (received
2026-12-11) and what has been done about each item since.

- Branch: `claude/site-update`. Reviewed commit: `c7ffa49`. Base: `development` `adb76c6`.
- Rules from the owner for this work: no refactoring, UI redesign or new features beyond the fixes;
  do not mark anything verified that was not; do not merge into `development`, deploy, close PR #1
  or integrate the boss-battle branch. A second independent review follows the fixes.

## Status

| ID | Priority | Topic | Status |
|---|---|---|---|
| MA-01 | P0 | Ranking scores are unverified self-reports | Partly fixed: the server computes levels from the save; the save itself is still client-written |
| MA-03 | P0 | Study log vs `progress.study` after reset / import | Fixed (see below) |
| MA-06 | P0 | "Remember me" differs between title and friends panel | Fixed (see below) |
| MA-07 | P0 | Revoking the profile can be undone by a late auto-update | Fixed (see below) |
| MA-08 | — | Library study-XP line used the raw timer log | Fixed (see MA-08 below) |
| MA-09 | — | Pre-fix study logs without `credited` (preview users only) | Open |
| MA-02 | P1 | Midnight split of study time | Open |
| Flaky | — | `loading.test.cjs` "HUD … stay invisible" fails intermittently | Fixed. Before `style.css` applied, the test read the map controls as visible at 0%. `#game[inert]` is now hidden by an inline rule in `<head>`: 0 of 8 runs failed (2 of 4 before). Back in CI |
| Flaky | — | `site.test.cjs` "Coast is visible" and "progress survives a reload" | Open. PR 8 CI attempt 1 failed both, attempt 2 passed; locally Coast failed 1 of 3 runs. In the failed reload the page came back with the progress from its first load (685 XP, 765-character JSON), so the localStorage writes made later in that session were lost across the reload in headless Chromium. In-session reads were correct. Root cause not yet confirmed |
| MA-04 | P1 | Definition-first / kind mix fails in multi-topic chapters | Open |
| MA-05 | P1 | Study day validation | Open |
| Banks | P1 | PR #1 commit `8079d27` not yet integrated | Open |
| Oracle | — | `deploy/oracle/setup.sh` issues | Open (separate branch, do not change in site-update) |

## P0 findings and fixes

### MA-01. Ranking score integrity
- Where: `server/storage.mjs:163–175` (saveProfile), `184–199` (ranking).
- Finding: the server stores the `level` and `totalXP` the client sends and does not check them
  against any study record, so any score can be submitted to the public ranking.
- Decision for now: no server-authoritative XP. The rankings first carried a self-report notice;
  the owner removed it (December 2026), so the scores are again shown without a caveat.
- December 2026: the server now computes level, XP and title from the player's saved progress
  (`server/levels.mjs`), using catalog XP per chapter, and ignores the numbers a page sends.
  A forged level or XP no longer reaches the ranking; a forged save (clears, boss wins) still can.
- Later: a server-verified ranking needs server-side attempts and answer checks or an XP ledger
  (see `docs/AGENT_TASKS.md` Task 07). Until then the ranking is for fun only.

### MA-03. Reset and import vs the separate study log
- Where: `site/js/main.js:341–353` (import, reset), `495–499` (boot credit).
- Findings: (1) after a reset the study log (`math-atlas-study-log-v1`) remained, so a reload
  restored the study XP; (2) importing a backup re-added the local log; (3) if the imported
  `progress.study` for a day was larger than the local log, later study did not add anything
  because the fold took the maximum of the two.
- Fix: the study log now remembers how much of each day has already been credited
  (`credited`, ms per day). Progress receives only the new time since the last credit, in whole
  minutes, still capped at 12 hours a day; time beyond the cap is consumed. Reset and import mark
  the whole local log as credited, so neither brings old time back and imported days grow from
  their imported value. Logs from before this change have no `credited` and are credited once.
  The log itself is kept (it still drives the library's "today / this book" totals).

### MA-06. "Remember me" in both sign-in forms
- Where: `site/js/accounts.js:212–231`; server default when `remember` is omitted.
- Finding: the friends panel had no choice and the server issued a 30-day cookie when `remember`
  was omitted.
- Fix: the friends panel has the same checkbox with the same stored choice
  (`math-atlas-remember-v1`, username only when on). Both forms always send `remember`. The
  server now treats a missing `remember` as "not remembered" (browser-session cookie, 24 h on the
  server).

### MA-07. Revoking profile sharing vs a late automatic update
- Where: `site/js/accounts.js:98–106, 340–345`, `server/storage.mjs:173–175`.
- Finding: an automatic `PUT /api/profile` sent before (or from another tab) could arrive after
  `DELETE /api/profile` and recreate the shared profile.
- Fix on the server: `PUT /api/profile` creates a profile only with `share: true`, which only the
  explicit "show my level" and "join the ranking" actions send. Automatic updates omit it and can
  only update a profile that still exists; after a revoke they change nothing. A client timer
  alone could not stop requests already sent or sent by another tab.
- Remaining: two explicit actions sent almost together (share, then revoke) can still arrive out
  of order; that needs a per-user sequence number if it matters.

## P1 items for the next session (not changed yet)

### MA-02. Study time across local midnight
- Where: `site/js/study.js:34–41` (credit), `55–68` (advance).
- A session from 23:59:55 checkpointed at 00:00:05 credits all 10 s to the new day; it should be
  5 s to each. Split each credited interval at local midnight (use `new Date(y, m, d + 1)` so DST
  days of 23 or 25 hours are right). Add a test with an injected clock.

### MA-04. Definition-first and kind mix in multi-topic chapters
- Where: `site/js/challenge.js:166–181` (draw), `site/tests/questions.test.cjs:141–159`.
- Picking one question per topic first fills every slot in chapters with two or three topics, so
  the definition and kind rules never run. Independent fixed-seed run: in multi-topic chapters with
  a definition available, 135 of 140 rounds had no definition; 230 of 360 rounds used one kind
  although several were available.
- The current test skips exactly those chapters (`round.length > topics.length`), which hides the
  failure. Rework the draw to weigh definition inclusion, kind variety, topic variety and recency
  together, and remove the exemption from the test.

### MA-05. Study day validation
- Where: `site/js/game.js:58–75` (cleanStudy, recordStudy).
- Accepts impossible dates (e.g. 2026-02-31) and future dates. Validate calendar dates, decide a
  policy for future days (e.g. drop days after today + 1 for time zones), and cap the number of
  stored days / total size.

### Question banks: PR #1 commit `8079d27`
- `claude/site-update` contains `chatgpt/topic-banks` up to `7ae420e`. The branch has moved on to
  `8079d27`: 100 new questions, 13 chapters, 9 written answers.
- To integrate: merge or cherry-pick from `chatgpt/topic-banks`, list any new file in
  `site/index.html`, rerun `python3 tools/question_kinds.py`, keep existing IDs and mappings,
  and check `questions.test.cjs` (classification and `docs/BOSS_QUESTION_COVERAGE.json`).
- Do not close PR #1 until the integration is confirmed.

### Oracle setup script (branch `claude/oracle-deploy`, keep separate)
- `deploy/oracle/setup.sh` 31, 91: rerunning without `REGISTRATION` can turn an invite-only server
  public. Keep the existing mode unless one is given.
- 67–106: no database backup right before an update and no rollback procedure.
- 149–158: the script can exit successfully although the HTTPS check failed.
- 109–118: overwrites the whole Caddy configuration.
- Do not change the VM or this script from `claude/site-update`.

## Confirmed by the independent review (no action)
- HTTPS cookies use `__Host-`, `Secure`, `HttpOnly`, `SameSite=Lax`; Origin and Host checks; rate
  limits per API; `ranked` defaults to 0 and the ranking needs a session.
- The 640 earlier chapters keep their questions, answers, choices and explanations.
- Study XP is capped at 720 minutes a day and does not change field XP, unlocks or quests.
- Chapters without banks get no invented questions; unclassified questions cannot become boss
  candidates.
- `question-kinds.js` matches its 964 source labels; the other 3,792 kinds are wording-based guesses.
- A 25-question mathematical sample found no clear errors. This is not a full mathematical review.
- The Pages copy list includes `title.css` and `fonts`.

## Second independent review — 2026-12-11, ec09fea

**Disposition: request changes; no merge or deployment.** The P0 fixes are present.
- MA-01: Korean and English self-report notices appeared in both rankings; the owner later
  removed them. Server-side verification remains open.
- MA-06: both forms use the shared remember preference and submit a Boolean; omitted means
  false on the server (index.mjs 133–139). Code review passed; native browser/server tests not rerun independently.
- MA-07: ordinary PUT now UPDATEs only existing rows; explicit share:true creates rows
  (storage.mjs 162–184). This closes the late automatic re-creation path. Explicit actions
  arriving out of order remain an acknowledged residual risk; no live concurrency test performed.
- MA-03: independent execution of study.test.cjs with an isolated JS require/assert shim:
  all 19 assertions passed. Additional synthetic checks: 60 min -> 10 XP, re-credit -> 10,
  reset -> 0, 12 new min -> 2, import 600 min then 12 new min -> 102. Core delta logic works.
  However, the following follow-up defects prevent calling the full study experience fixed.

### MA-08 (medium): library XP display still uses raw timer totals

site/js/library.js 452–463 and 696–709 compute daily XP/capped from local log minutes,
not progress.study, which is now intentionally independent after reset/import.
Reproduction: import a backup with 600 credited minutes today and use a clean local log;
study 12 minutes. Actual credited day is 612 minutes (102 XP); the library displays 2/120.
Conversely, reset after a 13-hour local log: actual progress becomes 0, but library shows
120/120 and falsely claims the cap was reached. The completion dialog has the same cap mismatch.
Use progress.study[MA.study.dayKey(Date.now())] for daily XP and cap status; retain raw totals
for the timer. Add UI assertions for reset/import and reaching the cap.

**Fix (2026-12-11):** `site/js/library.js` now takes today's study XP and the cap notice, in the
library line and the leaving dialog, from `progress.study` for today (`creditedDayXP`); the timer
and "Today" totals still show the raw log. `site/tests/study-xp.test.cjs` checks the line after
a reset over a 13-hour log (0/120, no cap notice) and after an import plus 12 min (102/120);
`library.test.cjs` still checks the 120/120 cap notice.

### MA-09 (medium, conditional): migration of already-credited pre-fix study logs

site/js/study.js 25–35 and 46–55, main.js 498–503: an old log without credited is treated
as wholly uncredited even when a pre-fix progress.study already contains those minutes.
Independent synthetic reproduction: old progress 60 min and old log 60 min without credited
become 120 min (20 XP instead of 10). Development adb76c6 did not persist study XP, so this
is relevant to users of the earlier site-update preview, not a normal development upgrade.
If that preview was used with real data, migrate overlapping minutes once (preserve actual
uncredited minutes and cap); distinguish legacy progress without study. Test both upgrade paths.

### Release gate and remaining items

MA-02, MA-04, MA-05, PR #1 extra 100 questions and Oracle issues are unchanged.
Keep PR #1 open; do not integrate conquest combat. No push or PR Actions runs were returned for
ec09fea; the new study-xp browser test is wired to library-validation but the full browser
matrix and native Node 24 server tests have not been independently run. The original review's
math sample remains a sample only. This documentation-only review does not modify implementation.

## Release scope decision (2026-12-11)

MA-10 (high): an isolated execution of the real creditStudy/game.save code with two page snapshots showed a stale timer tab overwriting leon chapter 1 (+20 XP) saved by another tab. Owner opted to ship all other features without study-time XP. This release removes boot/tick/finish credit calls, keeps chapter-only level XP, retains raw study logs, and replaces the release's study-XP browser assertions with a negative regression including an HTTP two-tab scenario. Original positive XP regression tests remain on PR #8. MA-10 is deferred, not fixed in the original implementation. Existing manual multi-tab write conflicts remain a pre-existing limitation. No Oracle deployment or boss combat is included.

Release bank integration: depth-4 batch from `8079d27` included (100 prompts / 13 chapters); original PR #1 stays open. All question tests passed in an isolated JS harness, not a native Node or Chromium run; GitHub CI remains required.
