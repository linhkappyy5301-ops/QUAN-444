# QUẬN 444 — ALPHA 4.0: HẺM MÁY | Handoff for Claude Code and other coding agents

## House rules (owner, 24 Dec 2026) — these come first
- Tell Duy the plan before changing more than one file. Short, in Vietnamese, no jargon.
- Change only what was asked.
- Run `bash tests/chay.sh` before saying done. Show what failed.
- Ask before deleting, publishing, sending or buying anything. `main` is the live game: merging or pushing to it needs Duy's yes each time.
- If you are guessing, say you are guessing.
- For file searches use the `Explore` agent (cheap model).
- The live build is `11/`. `dist/` and `choi/` are old builds: read them for history, do not edit them. `98/` is the old start page that loads `choi/`. Newer sections below win over older ones.

## Priority
Continue the EXISTING original game in this repository. Do not rebuild from scratch, substitute placeholder UI, change approved character designs or silently remove existing gameplay. Read this file, README.md, dist/index.html, dist/game.js, dist/living.js, dist/contracts25.js, dist/district25.js and relevant CSS/assets first. The historical Alpha 3.0 specification is in docs/ALPHA-3.0-historical-spec.md; **Alpha 4.0 decisions below supersede all conflicting older instructions.** Preserve unchanged requirements. User is Duy, artist QUÁI! lêDUY, owner of the fictional universe. Respond naturally in Vietnamese if asked.

## Build and run
This is a standalone static browser game in native HTML/CSS/JS and Canvas 2D, with genuine world-space x/y/z box geometry rendered by an oblique orthographic projection. No build dependencies, package manager, paid APIs, database, or external asset CDN are required. Serve dist/ via e.g. `python3 -m http.server 8000 --directory dist`, then open http://localhost:8000. From repository root run `node tests/smoke.cjs`; syntax-check the four JS files via `node --check <path>`. Test actual gameplay on desktop and mobile before shipping. Keep asset paths and script order. Treat this snapshot as the baseline; commit/version changes and make small, reversible improvements.

## Current playable baseline
- QUÁ TẢI: QUẬN 444 / QUÁ TẢI TẠI TÔN ĐẢN, ALPHA 4.0 HẺM MÁY. Published URL at export: https://qua-tai-quan-444.simplepike4.chatgpt.site
- Original fictional Sài Gòn at night; maintain approved graffiti logo and old night-city art, dark earth red, charcoal, neon green, amber, wet concrete, narrow alleys, Vietnamese signage. User disliked copied textures and replacing the original menu art. Make new original details only.
- 2.5D **free eight-direction movement** on x/y ground, z jump, buildings rendered as real projected geometric volumes, depth-sorted billboard pixel characters, fixed oblique camera that follows player, collisions, roof transparency for visibility. No side-scrolling platformer as main mode. Inspiration at conceptual level: Pokémon Black/White 3D environment with 2D sprites, Soul Knight responsive directional action/auto-targeting; don't copy proprietary assets, layouts or levels. Current two zones (Chung cư Khu A, Cống ngầm B3) have stylized geometry and interactive streets; no enterable interiors yet.
- Main menu (instrumental beat with browser gesture), choose one MAIN from the trio, remaining two SUPPORT (temporary summon or AI assistance, not constantly walking together), randomized contract board, briefing, gear, deploy, explore and objectives, extraction, HQ rewards/upgrades/inventory/cards/relationships, pick next MAIN.
- Contracts are **A (nghiêm trọng) and S (nguy cấp)**, immediately selectable, while explorer XP rank still progresses separately F→S. 25 original templates: 14 A + 11 S, 3 generated offers, filter/reroll/random. Song title references very rare (1.5% of S contract rolls; no ordinary contract naming dependency). Only verified artist release names for Easter eggs. No requirement to use the artist's released tracks as soundtrack.
- Current NPCs: 18 individually illustrated recurring clients including Mai Kính Gỉ, 6 prior + 12 new portrait-based characters; names/traits/values provisional. 7 functional shops/services: cơm sườn, radio, sửa xe, cà phê, rửa ảnh, cầm đồ, nước mía. Avoid generic fantasy speech; contextual Vietnamese text only.
- Dynamic rival encounter with choices to ally, compete, trade info or leave; other events: hidden cache, mutation, radio, hazard. Actual aid/rewards/buffs; persistence of coins, XP, discoveries, research, cards, gear, upgrades, trust, relationships and history via localStorage key qt444-living-v1; best score qt444-best. Preserve schema, tolerate old saves, never reset users silently.
- Original atmospheric Sài Gòn hip-hop instrumental beats retained. **NO voice acting, narration or speech synthesis output** (captions/dialogue text only). Old legacy code is overridden at load by contracts25.js; do not restore voices.
- Gothic/punk/steampunk menu system: locally embedded Cormorant Garamond, Oswald, Barlow Condensed fonts (Vietnamese glyph support; OFL licenses supplied), brass/copper trim and dark panels, clear typography, mobile joystick and separate controls, accessible control labels.
- Desktop W/A/S/D or arrows, Space jump twice, J attack (hold), K lướt, E scan/interact, F force interact, 1/2 supports, Q evolve, Esc pause, M audio. Mobile eight-direction joystick, scan, evolve, dash, jump, attack and support buttons. Maintain playability and readability.

## Character continuity (approved core direction)
- Lê Duy (1.72m, tallest): human form glasses, dark hair, olive tactical jacket, dark hoodie, burnt orange scarf, cargo pants, boots. Monster: organic black-gray spiked wolf-like head with green visor plates NOT eyes; red actual eye glint, anglerfish-like forward-curved lure correctly attached to forehead, teeth, orange scarf, segmented gunmetal armor with red accents, left shoulder machine/tubes, cargo/boots. Starts HUMAN, becomes monster only after combat hits and full evolution charge. Keep lure anchored/directional and silhouette consistent. Blood/iron, close melee.
- Lâm Chí Dũng (Khứa Dũng, ~1.67m): photographer, glasses, camera and gear. Evolved Thợ Săn Khung Hình: cybernetic salvaged tech, camera optics, exposed circuit boards, mechanical headset, cables and sensors; maintain human identity. Can repeatedly jump in, flash camera and stack short buff to attack power, speed and evolution; limited to 3 stacks. Ranged camera attacks as MAIN.
- Phương Linh (1.65m): dark hair and glasses, archer. Evolved Tiên Nữ F: lunar/moonstone pastel BLUE/white crystals, airy fairy aesthetic, bow. Signature support **Thạch Anh Trắng**: crystalline white protective shield and immobilization. Ranged crystal arrows as MAIN.
- Preserve friendship personalities: Duy ambitious/adventurous/discovery; Linh planner/stability/safety; Dũng humorous/friendly/documentary. All three play shared missions; no major canon shifts without approval. Stats, NPC names, new lore and card rules need user approval. Reference art is directional, not authority over established latest user decisions.

## Architecture
- `dist/index.html`: document structure, HUD, menu, joystick and scripts.
- `dist/living.js`: v3 persistence, HQ, card duel, merchant/relationship/event systems; some functions deliberately overridden later.
- `dist/game.js`: base game/char definitions, legacy side-view implementation still present but later runtime overrides it, HUD, sprites, sound, input and menu.
- `dist/contracts25.js`: effective v4 A/S generation/UI, brief, deployment, captions, difficulty and new NPC data. Loads after living.js and game.js.
- `dist/district25.js`: effective v4 world generation/rendering, movement, collision, combat, geometry, objectives, NPC/rival support and touch joystick. Loads last and starts main loop. Do not accidentally re-enable legacy functions or change script order.
- `dist/music444.js`: (audio pass) context-aware multi-genre music: keeps the two original MP3 beats and adds original procedural Web Audio tracks for HQ, street, B3, combat, boss, card duel and win/lose stingers; key N cycles tracks. Loads after district25.js and only wraps audio/screen functions. See docs/AUDIO.md.
- `dist/stages444.js`: (v4.2 "Qua ải") loads right after district25.js and before ui444.js. Splits each contract into 1–3 small closed stages (A 1–2, S 2–3, boss = 3), 0–2 non-repeating district buildings per stage, waves, stage gates, three extra enemy types (ranged Ốc Phun, flying Dơi Ăng-ten, pouncing Chó Sắt; provisional names). Overrides clearAt/loadLevel/drawGround/drawBuilding/mob25/drawMinimap/ldReady/collect. See docs/QUA-AI-v4.2.md.
- `dist/nhac444.js`: "Nhạc của tôi": user music via in-game picker (IndexedDB `qt444-nhac`) or `dist/nhac/danh-sach.txt`; feeds music444 playlists. Loads last.
- `dist/style.css`, `dist/living.css`, `dist/district25.css`: base → living district → v4 visual overrides.
- `dist/assets`: all exact production images, music, original game sprites/portraits and fonts. No remote downloads necessary. `art-reference`: OPTIONAL visual references, not runtime dependencies. No user raw private reference video/photo included.
- `tests/smoke.cjs`: lightweight VM smoke test of actual source, objective reachability, 400 contract generations, movement, attack/support, draw execution, reward and persistent save. Not a full browser/mobile simulation.
- `docs/ALPHA-3.0-historical-spec.md`: historical comprehensive requirements (38–50 living district), outdated direction F–S contract selection, voice, and side-view explicitly superseded.

## Next steps, recommended rather than authorized changes
1. Establish version control, audit source and run smoke tests plus browser QA. Keep old public build working.
2. Add visible depth and texture to Sài Gòn city: unique 3D building facades, alleys, rooftop/wall detail, layered neon/reflections/ambient street life, distinctive underground industrial B3; avoid generic repetitive geometry.
3. Improve directional animation and silhouettes (2D sprite billboards, ideally 4/8 directional atlases with idle/walk/attack/dash/hurt/death/evolution), richer distinct enemies and boss tells. Add/verify separate sprite atlas from artist if supplied.
4. Improve NPC variety, behavior, shops/interiors, environmental storytelling, weighted events and more rival teams. Preserve functional reward/persistence and no unsupported canon declarations.
5. Refactor legacy override architecture carefully; modularize only under regression tests. Consider a real WebGL/Three.js or Godot migration only if user approves; don't force engine rewrite or invent a larger game.
6. Expand save/export/import and mobile performance/test coverage, more distinct maps, enemy types, balanced progression/card mode. Existing playtest was limited; be transparent about what has/hasn't been tested.

## Alpha 5.x decisions (16 Dec 2026, supersede conflicting lines above)
- `main` = official merged build: Alpha 4.0 + PR 1–6 + ChatGPT branches (alpha-4.1-field-kit incl. Alpha 4.2 Chợ Đêm/Bến Hàng, motion-chatgpt) + Alpha 5.0 "ÂM BẢN" + 5.1 "ĐĨA 444" + v3 full-screen mobile layout. Old main f4d2b21 and original e52a8a3 stay in history.
- Story "Âm Bản" (8 VHS tapes, 2 endings, docs/STORY.md) and ĐĨA 444 (9 songs = 9 maps = 9 code-drawn bosses, docs/DIA-444.md) are DRAFT lore: names/boss designs need the owner's approval. They never change the trio's approved art.
- Music: never rip Spotify/YouTube. Real songs come from the player ("Nhạc của tôi", IndexedDB `qt444-nhac`, or `dist/nhac/danh-sach.txt`); file names containing a song title auto-attach to that song's map. Procedural placeholders play until then.
- Owner rule: do not copy Soul Knight (or any game); make Quận 444's own alternative.
- Mobile layout v3: on touch devices the canvas logical size follows the screen aspect (portrait ≈520 px wide, landscape ≈443 px tall; `u4Fit` in ui444.js, `VW/VH` are now `let`), the map fills the whole screen in both orientations and all controls float on top (joystick bottom-left, round cluster bottom-right, thin top bar). Desktop stays 960×540. Do not reintroduce the split "map on top / panel below" portrait layout.
- Extra save keys (main save `qt444-living-v1` unchanged): `qt444-hint-v1`, `qt444-grade-v1`, `qt444-story-v1`, `qt444-bai-v1`, `qt444-nhac` (IndexedDB), `qt444-ui`, `qt444-music-v1`.
- Script order: living → game → contracts25 → district25 → stages444 → ui444 → q444-rules → q444-next → q444-frontier → music444 → nhac444 → bai444 → juice444 → kyuc444 → story444. CSS: style → living → district25 → ui444 → stages444 → nhac444 → q444-next → alpha5 → bai444. tests/alpha5.cjs and tests/bai444.cjs assert this order.
- Modules: `juice444.js` (hit-stop, shake, damage numbers, combo/grade, retry, hints), `kyuc444.js` (Ký ức kết tinh perks), `story444.js` (tapes), `bai444.js` + `bai444.css` (ĐĨA 444), `alpha5.css`. Tests: `tests/alpha5.cjs`, `tests/bai444.cjs`, `tests/ui-fit.cjs` plus the older four.

## Working rules
Ask for user decisions when changing approved art, main characters, canon, dependency/platform or monetization. If adding mechanics, use original art/code and maintain mobile controls, save compatibility and Vietnamese diacritics. Report files changed and tests and distinguish implementation vs proposals. Never claim a new build is deployed unless verified. The ChatGPT Sites URL is separate from your portable copy; you cannot publish to it without authorized access. Do not overwrite the user's working live site. Never include credentials, API keys or unrelated private inputs.

## Alpha 5.3 decisions (Duy, 17 Dec 2026 handoff; supersede conflicting lines above)
- Contracts are F–S again (7 ranks) with mixed-rank random boards; explorer rank (`ldRank()`, XP) and contract rank (`c.rank`/`c.ri`) are separate. `dist/hopdong444.js` (after q444-frontier) owns ldMake/ldRoll/ldBoard/ldBrief/ldDifficulty; A=.88 and S=1.28 difficulty unchanged. Numbers in its `H` table are proposals awaiting Duy.
- ĐĨA 444: no sequential unlock, no "VNDNA after first night". The 9 songs are a rare special-mission pool that appears on the board from explorer rank D with rising chance (bai444.js `SPECIAL`, proposal). `?bai=all` = test mode.
- Music: only QUÁI! Lê Duy's official files via `dist/nhac/danh-sach.txt`. "Nhạc của tôi" UI and key N removed. Song maps without a file stay silent ("chờ audio của chủ dự án"); `?nhactam=1` = dev placeholder. Never rip Spotify/YouTube.
- Menu shows a slow monster gallery instead of the trio (alpha53.js; key art via `assets/menu/dithe.json`). Character select unchanged. New card art/frames via `assets/the/danh-sach.json`; card rules/stats unchanged.
- Runtime sprite standard (verified): horizontal strip, 192×227 per frame, feet on bottom edge, centre x≈96 (see juice444.js).
- Script order: … q444-frontier → hopdong444 → music444 → nhac444 → bai444 → juice444 → kyuc444 → story444 → alpha53. CSS ends with alpha53.css. Tests: 8 suites incl. tests/hopdong444.cjs. Details: docs/ALPHA-5.3-SO-LENH-F-S.md.
- Alpha 5.4 (same day): ChatGPT pack "Sài Gòn Dị Thể R1" integrated via `dist/saigon444-data.js` + `dist/saigon444.js` (loaded after alpha53). 2 maps as Qua-ải stages (35% chance, `?map=hemkhoi|baixe`), 12 image props, 12 idle NPCs, 9 monsters skinned onto existing telegraphed AI (no new stats), S boss sprite unused. Assets in dist/assets/saigon444/ (WebP). Test: tests/saigon444.cjs (9 suites).

## Alpha 5.5 decisions (16 Dec 2026)
- `dist/khoi444.js` (loaded LAST, after saigon444): buildings as 3D blocks (`q4House`), per-place density table `DENS` (dense hẻm/chợ/Hẻm Khói, medium sân chung cư/kho, sparse bãi xe/kênh/bến, none B3; proposal). Adds solid `kind:'house'` blocks along the back wall (reachability checked), richer backdrop rows, and redraws the 8 large ChatGPT pack buildings as 3D blocks (`b.sgId`); small pack props stay images. `?khoi=anh` = old flat images.
- Menu right panel = "CHUYỆN KỲ DỊ QUẬN 444" slides (alpha53.js `STORIES`, 8 DRAFT stories) + full-menu background `#mnBg`. ChatGPT images go in `assets/menu/chuyen/` via `assets/menu/chuyen.json` (by id). Missing-image list: docs/ALPHA-5.5-PHO-KHOI.md.
- Script order ends … alpha53 → saigon444-data → saigon444 → khoi444. Tests: 10 suites incl. tests/khoi444.cjs.

## Alpha 7.7 "Sổ hộ khẩu" (17 Dec 2026, live build is /choi/)
- `choi/taikhoan77.js` + `.css` (loaded last): local accounts (email + tên tài khoản, no password, no server). Each account owns all `qt444-*`/`q444-*` save keys; switching swaps them (snapshots in `qt444-tk77-snap:<email>`, registry `qt444-tk77-v1`). Device prefs (`q444-interface-57`, `qt444-ui`, music level/pref, playtest) stay shared. First account adopts an existing save (never reset silently). `?khach` = guest login without the gate (tests use it).
- Settings: Đổi tài khoản, Mã chuyển máy (base64 save code, import needs hold-to-confirm), Chơi lại từ đầu (hold 2 s, keeps one backup `qt444-tk77-bak:<email>` → "Khôi phục bản cũ").
- Daily: 7-night check-in ladder + 3 daily orders + chest, per account in `qt444-nhatlenh-v1`. Orders count deltas of `kills`, `archive`, `totalCrystals`, `LD.completed`. All reward numbers are PROPOSALS awaiting Duy.
- Recruit goals harder (`NEED` in tuyen75.js): Linh 3 contracts, Dũng 2 scan wins, Thiện 3 clean wins, Khang 3 rites, Dacol 3 evolved leaders. Already-joined heroes stay.
- keys59.js ignores keydown from text inputs. Touch HUD labels floored at 11–12 px. Tests: 14 suites incl. tests/taikhoan77.cjs.

## 11.1 decisions (22 Dec 2026, live build is /11/)
- New modules in `11/choi`: `v30-nhe.js` loads first (no-op DOM writes, adaptive canvas scale, `Q30Img` retry loader); `v30-tiep`, `v30-hien`, `v30-chi` load last, in that order. Styles in `v30.css`.
- Side-job pay is capped at 90% of the rank A hunt coins in `Q4H.H.coins`. Keep that cap when changing either table.
- Duy and Linh talk like friends in front of Dũng: no pet names or love lines in dialogue.
- `.png` art under `11/` holds WebP bytes under the old names (except `duy-face.png`). Do not "fix" the extension without updating references.
- Tests: `tests/v30.cjs`, `tests/dung11.cjs`.

## 11.2 decisions (23 Dec 2026, owner)
- Name spelling is exact: `QUÁI! lêDUY` (never upper-cased by CSS or code) and `BRINGHEAVENTOYOU` (the old name "Khôi" is gone; internal key `khoi` stays for saves). Spoken lines may still call him "Duy".
- Areas: Quận 444 = Xuân Về [0,1,2], Chợ Mù [6,3], Phỉ Thúy [7], Cống Ngầm [4]; outside it, Quận 222 = Dacol [5].
- Wardrobe frames always show both forms through `Q30Khung` (measured fit, shared floor line). Do not draw at fixed offsets.
- Rank colours come only from `.rankX/.hangX` in `v30-gon.css`. The `gon30` CSS layer is first on purpose so its `!important` rules win.
- Never reduce combat effects, damage numbers or shake: the owner likes them as they are. Tidy text only.
- 11.3: `BRINGHEAVENTOYOU` is written `HEAVEN` in narrow slots. Hero poses run on the display clock (`live` in v20-clock.js); do not put them back on 24 fps. Boss camera zooms back in (`can-chien99.js`).
- 11.3.1: the owner rejected the 11.1 spatial audio (murmur, growls, hum, fanfare, new rain). `v30-am.js` is gone; keep the 11.0 sounds and do not add ambience like it again. Xác Thiên Thần plays intro + beat only, never the rap sections. Trốn Khỏi… keeps its 11.1 order.
- 11.3.2: story comes first. `QPlan991.list()` puts the next chapter (`Q25Campaign.plan()`) on top until the first Mắt Xanh ending, with training tasks when the crew is weak; outfits come after. The story book is called "Cốt truyện". No "Thử cảnh" buttons.
- 11.3.2: ice visuals belong to Linh's original, Băng and Diều Cá outfits only. Any new Linh freeze must call `Q30He.tag(e)`; `frozen` stays as the mechanic.
- 11.3.2: each screen owns its lesson in `v30-chi.js`. New screens need their own page, never a shared vague selector.

## 11.4 decisions (23 Dec 2026, owner)
- Crossing into a dị bản must land straight in its story scene: never its menu, tutorial, drill or hints. `rift11.js` keeps the tear closed until the child frame posts `{ready:true}`; the child also posts `talk`, `won`, `fail`.
- Story dialogue is always people standing together in the city with speech bubbles, never a bare text box. Main story: `Q31Stage` (`v31-san-khau.js`) inside `Q25Lines`. Other worlds: `Q31Bong` (`v31-bong.js`) plus the world's own renderer (`v33-diban.js`, `low-poly/thoai.js`). Gate scene: `people()` in `v10-hem.js`.
- Rift lines live in the world where they are spoken, not in `rift11.js`. Retry after a loss skips the talk.
- Test: `tests/diban114.cjs` walks the whole chapter.
- 11.4.1: touch canvas renders at device density (`u4Fit`, up to 1.5 MP) and never below 1:1. `v30-nhe.js` steps down only if it measurably helps and never persists it: iOS low-power mode caps at 30 fps, which is not a slow device.
- 11.4.1: a hero in the original outfit must get the original skills unless the player binds another kit in Kho chiêu. Never preselect a kit there from a gift screen. Skill tiles crop to the drawn art (`verbs59.js`). In-fight notices go in the `ids` list of `v32-xep.js`.

## 11.5 decisions (23 Dec 2026, owner)
- The rift duel is today's player against the OLD Duy: current engine, HUD, level, gear, skills and outfit; old streets and old sprites (`di-ban-cu/duy-cu/*.webp`, baked from the old build). It runs in `11/dau-di-ban.html`, generated by `tools/gom.py` (see 13.7).
- `rift11.js progress()` copies the save into that frame's throwaway storage. Nothing is written back except won/lost.
- Boss numbers live in `v33-diban.js` (`MUL`, `EASE`, `gap`): upgrades must make the fight easier. Proposals awaiting approval.
- Never open the pause panel over a story scene. A lost canvas context (low memory on phones) is not a reason to pause there.
- `di-ban-cu/` itself is now only for free roaming.

## 11.6 decisions (23 Dec 2026, owner)
- Story order: Bà Tư at the gate, Bảy Móc fight in Hẻm Trên Cao (current engine), he tears space open and flees, Low Poly, old rift duel, final Bảy Móc fight, `regret`. `Q11.run()` walks the unfinished legs; `s.hem` in `qt444-rift11` is the checkpoint after the Hẻm fight.
- Gate and tear cutscenes live in `v34-canh-cong.js` (`Q34Canh.play`): beats with camera, actors in units of Duy's height. Beat flags set on `this` must not reuse `w,t,cam,on,tick,slow,hold,cut`. The gate is driven by `s.cut` in `v10-cau.js`.
- Bà Tư holds the gate, tells Duy to lean on her back, and pushes him out. Later scenes refer to this; keep it.
- Rift frames talk to the parent with `frameElement.q11post(...)`, never `postMessage` + `e.source`: WebKit loses the source for messages sent from a WebGL draw loop.

## 11.7 direction (23 Dec 2026, owner; merged to `main` as 12.0)
- Official chapter title: QUẬN 444: MẮT XANH VÀ MẮT NÂU. "MÁU VÀ SẮT" is reserved for another chapter. `di-ban-cu/` keeps its old name on purpose.
- Mắt Nâu (Bà Tư) = Máu. Mắt Xanh = Sắt. The story is the two learning to coexist without losing themselves, never "human good, AI bad". (An earlier brief said "Máy và Máu"; the owner corrected it to "Máu và Sắt".)
- Duy says `em` to Dũng and calls him `anh Dũng`. No mày/tao between the two, ever.
- The rice box is replaced by a story object, working name Mầm Sống. Name, design and any link to the Heart are NOT approved: keep it wrapped in cloth and unnamed on screen.
- APPROVED 23 Dec 2026: the gate scene (`v35-chong-cong.js`, `v35-tieng.js`, `nhac/ba-tu/` from `tools/tieng-ba-tu.py`); a real boat home leaves that same night and Duy gives it up to chase Bảy Móc; the player controls Duy on Day 29. Never merge to `main` without the owner's yes.
- Any line where Duy finishes counting must read as counting ("Tới ba rồi… bà ơi."): a lone "Ba." reads as "father".
- `v36-doi-thuong.js` (`Q36Canh`): everyday scenes before the gate: `xoi1..3` (played on the island between hunts) and `hien`, which always follows `argue`. Saves that already passed `argue` see `hien` right before the gate. Test: `tests/doithuong118.cjs`.
- Bà Tư is resident 57 (hat, brown iris). States: `hold`, `warm`, `nhin`, `mo`, `ngoi`, `ngoimo`.
- Chapter 6: the boat home is visible behind the railing in `rach` (`v34-canh-cong.js`); Duy looks at it, then chases. Old Duy asks "Mày tới ngày hai mươi chín chưa?".
- Chapter 7: `n12,n16,n20,n24,n27` in `v36-doi-thuong.js`, one per island visit after the gate, each from its own day. Residents fade into green outlines (`f.xanh`).
- Chapter 8, Day 29: `n29a` → `v37-ngay29.js` (`Q37Ngay`, about 40 s, player controls Duy) → `n29b`. Plays once on the island after the first Mắt Xanh ending. Owner decided 23 Dec 2026: people do die that day, never shown on screen; the child from the gate lives and avoids Duy from then on. No score, reward, combo or health bar, one hit sound for everything, and nothing is written to the save except "seen".
- Day 29 look (owner, 23 Dec 2026): in Duy's eyes everyone is a monster: black shape, green outline, horns, claws, red eyes. They glow red, claw him, his health bar drops (never below 14%, he cannot die) and he hits back. They are residents grabbing his arm; the lure's light dissolves the monster into the child. Still no score or reward.
- Sad faces: `team15/{duy,linh,dung}-buon.png`, same drawing with new brows, lids and mouth. Use `mood:'buon'` in `Q15Team.draw`, or `buon:[...]` on a `Q36Canh` scene. Shown to the owner 23 Dec 2026, APPROVED 23 Dec 2026.

## 12.0 the full story (23 Dec 2026, live)
- OWNER RULE: never remove the choice before Mắt Xanh (`rush`/`hold`), the fights, the two alternate endings and their outfits, the full-set condition, the rematch, the true ending, playable Mắt Xanh and S+. Only the scenes after the last win were restaged.
- All in `v36-doi-thuong.js`: `mo` (cold open, before `boat`), `sao` + `sao2` (star rescue, started from `Q14Fall.start`; the old drawing stays as fallback), `rescue` ("Khác màu thôi"), `baTu`, `home`, `morning`. These ids override the old text in `v25-lines.js`; `credits`, `return`, `choice`, `rush`, `hold` still play there.
- Mắt Xanh says `ta` until the true ending, then `tao`: it learned that from Duy.
- Low Poly: two residents hide with a watermelon while a Ghế Cắn runs past (`bayDan` in `low-poly/thoai.js`), using only things already in that world.
- Test: `tests/doithuong118.cjs` covers the whole order.
- `xoi1` "Bốn gói" (owner's lines, 23 Dec 2026): they order three, Bà Tư makes four because the fourth is hers. `n12` ("Còn gói của cô đâu?") and `morning` ("Gói đó của bà.") call back to it; keep the three in step.

## 13.1 GPU lighting (24 Dec 2026, live)
- `11/choi/v38-anh-sang.js` (`Q38Sang`, loads last) relights the Canvas picture on a WebGL2 canvas `#sang38` laid over it. `11/low-poly/anh-sang.js` (`Q38Low`) does the same job for the 3D world. The 2D game below is always complete, so switching the layer off shows the old picture.
- The frame is split in three real layers: ground (`Q18Duy.floor`), objects, text + hit effects. Text and hit effects are never relit or blurred. World labels are queued and written last (`Q38Sang.hoan`).
- A new scene canvas calls `Q38Sang.tach(ctx)` after its background and `Q38Sang.phim(canvas, ground, t)` at the end of the frame. Only one canvas may do so at a time: anything underneath must stop drawing.
- Tiers 0-3 (`nac`); 3 = off. Phones start at 1. CPU renderers keep the old picture. A 30 fps lock is not a slow device: if stepping all the way down does not help, the old tier returns. `v30-nhe.js` waits for this governor.
- Setting: "Ánh sáng nâng cao" in Cài đặt, key `q444-gpu-v1` (device-wide, not per account). Dev: `Q38Sang.chon('on'|'off'|'auto')`.
- Never sharpen or rim-light ink lines. Real fps on phones has not been measured. Test: `tests/anhsang131.cjs`.

## 13.2 (24 Dec 2026, live)
- `v39-tai.js` must stay the first script: it queues every image requested during boot (150+, 32 MB) and loads them after the title is up, sooner when code asks for them. Images for the title (`/island/`) go first. A new title-screen image needs `fetchPriority='high'`.
- 13.4: the owner rejected the ZzFX jump, hit, kill and landing sounds. They are gone; keep the 12.0 sounds and do not add combat sounds again unless asked.
- `v39-ro.js`: names and health bars of enemies close together stack upwards. Drawing only.
- The player never turns transparent: invulnerability blinks the ring under the feet. Faded buildings are drawn behind the player. Gate plaques fade while fighting next to them.
- `v15-team.js`: the flat patch on Duy's trousers is filled with cloth from the owner's drawing (`weave`); Duy leans into the run. Same art, no redrawing.
- Bà Tư and the cart keep their drawing: the owner does not want them redrawn by code.
- Test: `tests/ro132.cjs`.

## 13.3 sharper story art (24 Dec 2026, live)
- `11/choi/net40/*.webp` are Real-ESRGAN x4plus (BSD-3) enlargements of the owner's own drawings: 6 story backdrops, the trio, Duy's evolved form and the three sad faces. Nothing is redrawn; originals stay and are the fallback.
- `v40-net.js` (`Q40Net(path)`) loads one only when a scene asks, returns null until it is decoded, and keeps at most two backdrops. Never request these at boot.
- `v15-team.js`: `r.k` is pixels per authored unit (1 for originals, 3 for sharp). All joints stay in authored units. The sharp set is used only when a hero is drawn taller than 560 px; costumes still use the original size.
- Changing a source drawing means regenerating its `net40` file.
- Sad faces: skin-coloured rectangles that covered the hair were removed; brows, lids and mouth are unchanged.
- `assets/city.webp` (1.6x) and `assets/film69/b3.webp` (2x) were replaced in place.
- Test: `tests/net133.cjs`.

## 13.4 (24 Dec 2026, live)
- `Q38Sang.phim` needs an OPAQUE canvas. The island canvas is a transparent layer over an `<img>`: calling `phim` there hid the map on phones. It calls `roi()` (hide) instead.
- Touch devices default to GPU lighting off (owner reported lag on iPhone). A stored `auto` counts as off there; the switch stores `bat`, which keeps the governor. Same rule in `low-poly/anh-sang.js`. CPU test machines never turn this layer on, so test screens with `Q38Sang.chon('on')`.
- Touch devices load `net40/nho-*.webp` (2000 px) backdrops. `v39-tai.js` loads 8 images at a time.
- Wardrobe: the human and evolved forms always share one body scale (`Q30Khung.mucChung` / `chung`). If arms or wings do not fit, both shrink.
- Test: `tests/sua134.cjs`.

## 13.5 smooth animation (24 Dec 2026, live)
- Monsters: `v14-beasts.js` cuts each species once into rigid parts (`build`) and reassembles them every display frame (`play`). `carve(id, dang, live, pen)` is still the only drawing code: a pose is `{v,u,rot,load,punch,spent,gait,breathe,blink}`. Any new part must go through `at`/`cut`/`line`/`disk`/`hose`/`flex`; never touch `c` directly outside them, and keep the call order independent of the pose.
- `Q23Beasts.motion(e)` gives the continuous pose. State, telegraph and strike timing still come from `sample()`; do not move them. The old engraved cels remain for the book, for reduced motion and until a rig is ready.
- Heroes: `Q15Team.join` keeps the difference between two moves and lets it decay (20 ms into attacks, 55 ms otherwise). Drawing only. Outfits with painted strike cels (e.g. Thiên Mệnh) still cut between cels.
- Falls start from the monster's last live pose (`Q14Beasts.last`).
- Test: `tests/muot135.cjs`.

## 13.6 detail pass (25 Dec 2026, branch until the owner says yes)
- Sad faces (`*-buon`) are rebuilt from the normal 3x faces: only brows, lids and mouth differ, with strokes as heavy as the original. Never hairline strokes.
- `Q15Team.draw({sit:'ngoi'|'quy'})` bends the real drawn legs. Never draw flat polygon legs over a hero.
- Story props go through `ve(g)` in `v36-doi-thuong.js`: shading, carved grain (`van`), uneven outline. Steam is `khoi`. New props use these helpers.
- `v10-private/residents.js` re-carves a figure at 2x or 4x when a camera draws it large (at most 18 large tiles kept).
- Close-ups soften the backdrop slightly (`mem`, at most .42). The owner dislikes blur: do not raise it.
- Portrait phones: story picture is 150vw tall (`.canh36`, `.canh37`).
- What code cannot fix is listed for ChatGPT in `docs/nho-chatgpt/README.md`.
- Test: `tests/soi136.cjs`.

## 13.7 entry links, bundles, memory (25 Dec 2026, branch until the owner says yes)
- **Edit `11/goc.html` and the separate files in `11/choi`, never `11/index.html`, `11/dau-di-ban.html` or `11/choi/gom-*`.** Those are built by `python3 tools/gom.py`. Rerun it after EVERY change to a script or stylesheet (the test checks). First time: `npm install --prefix tools`. `/11/goc.html` runs unbundled, for debugging.
- `gom.py` only bundles the download. `Q37.g(...)` still runs each file as its own `<script>`, in the old place and order. Do not concatenate them for real: later files redeclare earlier functions and test names with `typeof`. Files that read `document.currentScript.src` stay separate (`RIENG`).
- `/`, `/98/`, `/choi/`, `/tai/` are redirect pages to `/11/`, built by `tools/loi-vao.py`. The old game itself is `98/ban-cu.html`. `/11/` keeps its saves under the prefix `mvs-10.25/`, so old saves are NOT visible there: a device with an old save is asked which build to open. Never delete or silently move those saves.
- `stages444.js` reuses one ground canvas for every area. `Q37Nha(canvas…)` (`v30-nhe.js`) frees an offscreen canvas that is being replaced; call it before dropping any large one.
- Measured in a fight: light gradients cost almost nothing. The cost is about 27 MP of stacked full-screen art per frame. Removing visible layers needs the owner's yes.
- Tests: `tests/gon137.cjs`.

## 13.8 kits follow the outfit (25 Dec 2026, owner)
- Wearing an outfit always gives that outfit's own kit. A kit bound by hand in Kho chiêu belongs to the outfit worn at that moment (4th cell of the row in `q444-bo-chieu-v1`); rows without it are leftovers and ignored.
- Changing clothes calls `Q18Book.dress(i)`: it drops the hand-bound kit and unequips the specimen in U/I. Any new place that changes an outfit must call it. The restore at boot must not.
- Test: `tests/chieu138.cjs`.
