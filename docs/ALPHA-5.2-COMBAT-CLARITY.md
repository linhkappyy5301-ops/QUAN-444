# Alpha 5.2 — Combat clarity, checkpoint 1 (17/12/2026)

Base: official Alpha 5.1 `2a518e2ccb0a3fbcb9cd5737e2c8b7fd673a9888`.
This is a small, reversible gameplay patch, not a new engine or a complete Alpha 5.2 release.

## Changes
- Retry the same contract: reset run score, grade statistics, combo timing, hit-stop, pickup rhythm, queued hints and previous target; keep the previously seen hints and saved progression. First room counts once. Advancing within a run still keeps cumulative score and room count.
- Ordinary moving ground crawlers near the player spread gently when overlapping. The original collision function is used, motion is bounded and time-scaled; no push on the player, boss, frozen/stunned, flying, special-AI or telegraphing enemies. Damage, HP, targeting range and cooldowns are unchanged. Spacing may naturally change the timing of encounters.
- Brief golden brackets show the actual nearest auto-aim target after a valid normal attack; the character's own-color foot arc and chevron appear only when sprites overlap. These are drawn in the 2.5D scene without new assets or changes to HUD layout.
- No changes to character art/stats/lore, contract generator (A/S, explorer rank F→S), controls, music, or main save schema. No new dependencies.

## Regression checks
All seven existing Node VM suites passed with the patch: alpha5, bai444, q444-duel, q444-frontier, q444-next, smoke, ui-fit.
Added assertions to alpha5 for same-object retry resets, ordinary crowd spacing, collision and pause safety, stationary special/frozen/telegraph enemies, unchanged player position, the target selected by each of the three characters, and dead target cleanup. The draw path runs in the VM using a mocked canvas.
Browser visual and device QA remain pending: the local Chromium launcher exists but the executable is absent. Do not interpret the VM test as a real browser playthrough.

## Preview checklist before merging
1. Run `python3 -m http.server 8000 --directory dist`, open `http://localhost:8000` and test desktop, touch portrait and landscape (`?touch=1`).
2. Choose each of the three MAINs, fight clustered enemies, verify the highlighted target and player marker do not obstruct warning rings or HUD.
3. Die, retry the same contract, finish a room, then extract. Verify no carried run score or doubled reward; check reload persistence.
4. Existing character sprites unchanged; compare FPS and touch comfort. Subsequent checkpoints: approved QUÁI R2 movement atlas validation; richer map/monster visuals based on verified MV references; music via approved source only.
