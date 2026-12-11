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
| MA-01 | P0 | Ranking scores are unverified self-reports | Labelled in the UI (see below); server-verified ranking not started |
| MA-03 | P0 | Study log vs `progress.study` after reset / import | Fixed (see below) |
| MA-06 | P0 | "Remember me" differs between title and friends panel | Fixed (see below) |
| MA-07 | P0 | Revoking the profile can be undone by a late auto-update | Fixed (see below) |
| MA-02 | P1 | Midnight split of study time | Open |
| MA-04 | P1 | Definition-first / kind mix fails in multi-topic chapters | Open |
| MA-05 | P1 | Study day validation | Open |
| Banks | P1 | PR #1 commit `8079d27` not yet integrated | Open |
| Oracle | — | `deploy/oracle/setup.sh` issues | Open (separate branch, do not change in site-update) |

## P0 findings and fixes

### MA-01. Ranking score integrity
- Where: `server/storage.mjs:163–175` (saveProfile), `184–199` (ranking).
- Finding: the server stores the `level` and `totalXP` the client sends and does not check them
  against any study record, so any score can be submitted to the public ranking.
- Decision for now: no server-authoritative XP. The friends and everyone rankings say in Korean
  and English that the scores are self-reported by each player and not verified by the server.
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
