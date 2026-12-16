# Alpha 5.2 — Combat clarity, checkpoint 1 (17/12/2026)

Base: official Alpha 5.1 `2a518e2ccb0a3fbcb9cd5737e2c8b7fd673a9888`.
This is a small, reversible gameplay patch, not a new engine or a complete Alpha 5.2 release.

## Changes
- Retry the same contract: reset run score, grade statistics, combo timing, hit-stop, pickup rhythm, queued hints and previous target; keep the previously seen hints and saved progression. First room counts once. Advancing within a run still keeps cumulative score and room count.
- Ordinary moving ground crawlers near the player spread gently when overlapping. The original collision function is used, motion is bounded and time-scaled; no push on the player, boss, frozen/stunned, flying, special-AI or telegraphing enemies. Damage, HP, targeting range and cooldowns are unchanged. Spacing may naturally change the timing of encounters.
- Brief golden brackets show the actual nearest auto-aim target after a valid normal attack; the character's own-color foot arc and chevron appear only when sprites overlap. These are drawn in the 2.5D scene without new assets or changes to HUD layout.
- Quest tracker now guides to remaining room enemies or a boss even after the overall contract quota is met, waits without guiding to a locked exit during pending waves, and labels the next room gate separately. The expanded list still shows contract totals. Menu identifies the playtest as Alpha 5.2.
- Fixed an existing ending-eligibility edge case found by a randomized test: if the player qualified for Kết Đen before the final contract, new memories found in that contract cannot retroactively increase the threshold. Persist the earned flag in the existing story flags; no new main-save field or story text.
- No changes to character art/stats/lore, contract generator (A/S, explorer rank F→S), controls, music, or main save schema. No new dependencies.

## Regression checks
All seven existing Node VM suites passed with the patch: alpha5, bai444, q444-duel, q444-frontier, q444-next, smoke, ui-fit.
Added assertions to alpha5 for same-object retry resets, ordinary crowd spacing, collision and pause safety, stationary special/frozen/telegraph enemies, unchanged player position, the target selected by each of the three characters, and dead target cleanup. The draw path runs in the VM using a mocked canvas.
Desktop browser QA (managed preview) passed: actual start, intro, choose Duy, first contract, normal attacks, skills, both supports, 2 crystals, scan, evolution, 4 kills, extraction, grade C, F→E, 189 coins, and reload persistence. The room-gate guidance fix was prompted by noticing the tracker said exit before the last wave died. Added regression assertions for the remaining mob, waiting for spawn, and gate completion. Physical iPhone QA and full playthroughs of all nine song maps remain pending.

## Preview checklist before merging
1. Run `python3 -m http.server 8000 --directory dist`, open `http://localhost:8000` and test desktop, touch portrait and landscape (`?touch=1`).
2. Choose each of the three MAINs, fight clustered enemies, verify the highlighted target and player marker do not obstruct warning rings or HUD.
3. Die, retry the same contract, finish a room, then extract. Verify no carried run score or doubled reward; check reload persistence.
4. Existing character sprites unchanged; compare FPS and touch comfort. Subsequent checkpoints: approved QUÁI R2 movement atlas validation; richer map/monster visuals based on verified MV references; music via approved source only.
