# QUẬN 444 — Alpha 4.1 Field Kit (review branch)
 
## Scope
A reversible extension loaded after the existing Alpha 4.0 UI. No original CSS, JS engine, save schema, character design, objectives, map or accepted assets were replaced. Inspired by vintage biomechanical interfaces, archival evidence and aged copper; the palette is original rather than a replica. No speech synthesis. Current fonts retained. Main remains untouched until review and merge.

## Gameplay
- **R / special:** Duy charges toward a visible enemy, with short invulnerability, collision-aware movement, and an on-contact blow (human range 240, evolved range 340). V: close-range steel claw sweep.
- **R / Dũng:** scan real monsters using E, unlock their dossiers and cards, then summon one recorded species for 10 seconds; V cycles collected species. A separate localStorage key preserves scan records without altering old saves. Mission specimen counters stay separate.
- **R / Linh:** white quartz shield/freeze, purple AoE blast/stun, blue moonstone healing/target freeze. V cycles crystals. Skill costs and cooldowns are playtest values.
- 8 field monster variations plus Mồm Cống; variants have identities, stats, melee/ranged patterns, telegraphed specials. Existing crawler/boss sprites are reused with identity accents pending individual approved art; dossier artwork uses the supplied reference photos.
- Resident, researcher and hunter interactions at new field positions, once per mission, with different temporary support effects. Uses existing NPC identities/portraits. B opens the dossier. 
- Six tracks total: 2 existing area instrumentals + 4 original procedural loops (menu fossil, combat iron, boss pressure, duel tape). Dynamic context switch after audio consent. Distinct synthesized hit/rush/arrow/camera/crystal/summon/scan/card cues. Source: tools/q444-audio.py.

## Score duel
New 16-card prototype with independently designed stats/elements/costs. Reference sheets inform layout/art only, not card numbers. The illustrated monster card art is cropped at display time; the old printed stat panels are not the game rules.
- Select up to 8 owned cards; practice-only loan cards fill to 6 when needed. Each card can be played once, in ATK or DEF stance. Pass to conserve EN.
- Five rounds, a round win awards exactly 1 point; ties award neither. Highest points wins. Start 5 EN; recover 3 per next round, cap 9. Opponent commits before player's choice; only faction/origin/cost are telegraphed.
- Counters: Máu > Sắt > Điện > Máu; Ảnh > Bóng > Tinh thể > Ảnh; Ô nhiễm > Thủy > Hư Không > Ô nhiễm. Advantage +450; opposite dual-type advantages cancel. Shared element in previous two plays +350; shared origin +300; matching territory +200. Guard against attack +200. Card-specific abilities add more tactical decisions.
- New cards and skills are initial balance proposals and need human playtesting. Vũ trụ is an origin, Hư Không is an element.
- Existing 20-coin practice reward retained (once per completed win). No card wager or purchase required. Loot, scans and shop use existing collection.

## Verification
Run from root:
```sh
node tests/smoke.cjs
node tests/q444-duel.cjs
node tests/q444-next.cjs
```
Unit tests simulate 150 score duels, check no repeat use, counters, loan cards, nonnegative EN, synergy, and committed AI. Extended existing VM smoke checks real combat/scan/summon/crystals, 400 generated contracts, map reachability, path navigation, rendering stubs, saves/rewards. Browser/physical-device and subjective audio playtesting are still needed.
