# Math Atlas — Conquest, bosses and equipment (Task 14)

Status: design and isolated combat-engine prototype; NOT integrated into the game. User direction recorded 2026-12-10. All names, numbers and reward balancing below are proposals, not final decisions.

## User-approved direction
- Each field has a boss asking harder questions from its textbooks, including multiple-choice and objectively gradable written answers. Defeat the boss to conquer the land.
- Defeat every field boss in a continent to unlock its continent boss. Its encounter must cover every textbook in that continent.
- Correct answers reward gold and XP; field/continent conquest gives substantial gold, XP and diamonds.
- Timed boss questions; timeout reduces player HP; zero HP means death and a new attempt.
- Weapons and armor; field conquest permanently improves the corresponding continent's distinctive weapon stats (e.g. Analysis critical chance/damage, Geometry & Topology attack).

## Gameplay / coverage
- Keep ordinary chapter learning, map soft locks and historical XP as they are. A finished book and a conquered field are different states. Add a castle/skull icon to a field; show status unavailable/ready/conquered and clear reasons for any lock.
- Field boss: sample difficulty 2–3 objectives across several different primary-field textbooks; recommended preparation is visible, not a hard requirement at first. Require a minimum set of book/topic seals plus sufficient damage. Start with 5–8 questions per attempt and adjust to actual content. Wrong answers and timeouts may require replacement questions.
- Continent boss: require every nonempty field's boss clear plus every primary-field textbook in a versioned encounter manifest to have suitable verified questions. Deduplicate cross-listed books by stable ID. Never silently omit a book because its bank is missing; show exactly what is missing. Empty planned fields have no boss until populated; expose scope and version explicitly. Tutorial/Combinatorics islands may have island bosses under the same rules.
- Continental gauntlet: group books by field into phases of manageable size. Each required book earns a seal only after a correct answer mapped to that book; no repeat question ID within the same encounter, even when topics are reused across books. If sufficient distinct questions cannot be allocated, do not open that encounter. An eligible question for two books cannot give two seals at once. Do not require every individual question in the database; the proposal is every textbook represented. If the user wants all chapter objectives, revisit the manifest rule.
- Correct answers deal damage; wrong/timeout damages player HP. Boss victory requires BOTH boss HP = 0 and all required seals. Crits cannot skip content. If the deck is exhausted without victory, fail the attempt and retry with a newly generated deck. Initial engine supports a single encounter; for a multi-phase continental boss, design persistence for completed phases, resetting the current phase on death; whether to reset all phases is an owner decision. Field death resets the fight. Do not erase ordinary study progress.
- No timer in normal studying. For boss fights use a per-question deadline (proposed 45–120 seconds depending on difficulty and input type, longer for written answers), an accessible extended-time setting, explicit start and explanation after submission. No background tab catch-up cascade. On refresh, do not grant a fresh timer for the same question; persist deadline/encounter or clearly forfeit after confirmation. Timed mode is an entertainment challenge, not a certification of mathematical ability.

## Equipment proposals
Each area unlocks its own weapon on entry/first field challenge, and each first field conquest increases that weapon's mastery. Recompute mastery from distinct conquered field IDs, never count repeated kills. Equipment is selectable; one weapon and one armor equipped, no additive stacking from all unequipped weapons. Names are working names:
| Area key | Weapon | Per field conquest |
|---|---|---|
| foundations | Axiom Grimoire | +5% attack, shield-oriented |
| algebra | Ringblade | +8% attack |
| representations | Mirror Scepter | +3 percentage points critical chance |
| analysis | Limitblade | +2 percentage points critical chance, +0.03 critical multiplier |
| geometry | Topology Spear | +10% base attack |
| numbers | Prime Hammer | +8% attack |
| applied | Vector Bow | +5% attack; future time bonus |
| combinatorics | Counting Daggers | +3 percentage points critical chance |
| tutorial | Explorer's Sword | +5% attack |
Critical chance capped at 35%; multiplier capped at 2.5. Armor reduces incoming damage (cap 40%) and may increase max HP. Gold purchases equipment/cosmetics and upgrades at deterministic prices; diamonds are earned by conquest, used for rare cosmetics/gear and never purchased for real money in initial release. No random paid loot boxes.

## Economy proposals (tune after playtests)
- Regular questions: first correct stable question ID awards a modest gold/XP grant; repeated answers must not farm uncapped XP or gold. Existing chapter clear XP is retained, separate from these bonuses. Decide how to display academic XP versus combat bonus XP before integration; do not alter historical academic XP or existing unlock conditions accidentally. Avoid retroactively charging or rewarding old records.
- Field victory: proposed 300 gold + 100 bonus XP + 1 diamond. Continent victory: 2500 gold + 1000 bonus XP + 10 diamonds. One-time conquest ledger keyed by stable boss ID, atomically persisted with conquered status; replays are practice without repeat first-clear reward. Loss costs no gear or currency. Core prototype merely returns the reward quote; it does not award currency or persist it.
- Add a versioned RPG state extension to the existing progress export/import without invalidating old saves; validate, cap and migrate currencies, IDs, owned/equipped items, reward claims and encounters. Derive mastery from conquest ledger. Reset clears RPG state. Offline state is self-reported; future public competitive rankings require authoritative server validation, not client-reported combat outcomes.

## Assessment
- Depends on Task 03 shared stable question IDs, Task 02 KaTeX, and expansion of reviewed question content. Use a curated boss pool, not random selection of all existing introductory banks.
- Multiple choice is deterministic; written numeric, rational, finite-set and canonical short-answer types require explicitly typed graders and documented equivalence/tolerance. No eval, no arbitrary free-form symbolic equality or proof grading claims. Proof questions may be practice with rubric/self-check, not objective scored boss questions until an appropriate grader exists.
- Correctness must be established by a mathematical reviewer: assumptions, scope, distractors, answer uniqueness, time feasibility. No difficulty label alone substitutes for review.

## Implementation phases / acceptance
14A: pure combat rules prototype (no UI); deterministic injected clock and RNG; validate scope, unique question IDs, finite stats, timeout/wrong/correct, HP floor, death, retry, crit cap, mandatory book seals, first-conquest eligibility and reward quote. Current PR only covers this subset. No browser integration.
14B: persisted economy, equipment, conquest ledger and versioned save migration; tests for duplicate reward, import/reset, rollback, scope changes, mastery caps.
14C: build boss manifests from verified topic bank/book/field mapping; expose readiness and missing banks; allocate distinct questions across every required book; add objectively gradable answer types and math rendering.
14D: boss battle dialog/map marker, HP bars, countdown, inventory/shop, effects, keyboard/mobile/reduced motion and KO/retry; verify actual timeouts, duplicate submissions, save/restore, all browser paths and visual regression. Integrate only after CI gate and topic-bank PR are reviewed.
14E: continental multi-phase encounters, persistence and checkpoints; verify scope and every required book seal. Test a full synthetic continent with many books.
14F: balancing and public server integrity (if needed). No live leaderboard, external payment or claims of verified academic achievements without server-side design.

Update HANDOFF.md with actual implementation status and test evidence on integration. Keep this spec in sync with user decisions.
