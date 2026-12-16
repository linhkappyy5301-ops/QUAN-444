# QUẬN 444 — Alpha 4.2: Chợ đêm & Bến hàng

Built on Alpha 4.1 (no changes to Claude's ui444.js or ui444.css).
- Two original 2.5D playable maps: Chợ Đêm Tôn Đản, Bến Hàng Số 7, each has its own collision layout, floor, props, warehouse or stall geometry, six crystals, four specimens, fourteen enemies and seven interactive locations.
- Contract board always offers one old area and both new areas; preserves A/A/S choices and A/S filters. Eight new contract templates.
- Four original generated transparent pixel-style sprites (Kim Tuyến, Vồ Mái Tôn, Mai Sắt, Sứa Nhiễu), sliced from one ImageGen sprite atlas. Runtime motion is state-based movement, sprite squash/hover/hit and attack effects, not a complete frame-by-frame spritesheet.
- Kim Tuyến: locked target warning, actual projectile blocked by walls, retreat.
- Vồ Mái Tôn: crouch windup, fixed landing, physical leap, brief slowdown on hit; dash clears it.
- Mai Sắt: 62% damage reduction while braced, announced slam, exposed recovery.
- Sứa Nhiễu: fixed three-second energy drain field; dash or leave the field.
- Four new scan-unlocked cards, two duel terrains, themed opposing decks. Dũng can summon the new monsters.
- Existing save keys, game controls, UI and 2.5D camera are preserved.

Files: dist/q444-frontier.js, dist/district25.js (single custom AI bypass), dist/q444-next.js, dist/q444-rules.js, dist/index.html, dist/assets/q444/foe-*.png. Tests: tests/q444-frontier.cjs, tests/q444-duel.cjs. ImageGen built-in prompt: four separated transparent original dark charcoal pixel-art monsters facing left: iron stilt insect sniper, frog/wolf pouncer, bone-armored crustacean, floating electric jellyfish cluster. Cropped into individual PNGs with original alpha preserved.
