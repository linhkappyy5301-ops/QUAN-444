# QUẬN 444 · MẮT XANH VÀ MẮT NÂU

## House rules (owner, 24 Dec 2026) — these come first
- Tell Duy the plan before changing more than one file. Short, in Vietnamese, no jargon.
- Change only what was asked.
- Run `bash tests/chay.sh` before saying done. Show what failed.
- Ask before deleting, publishing, sending or buying anything. `main` is the live game: merging or pushing to it needs Duy's yes each time.
- If you are guessing, say you are guessing.
- For file searches use the `Explore` agent (cheap model).
- Continue the existing game. Preserve approved character designs, locations, story, game systems and the player's local profile.

## Single approved baseline

Duy chose **13.9.2**, commit `a8176af0de3036505f591ddba8364ca69c1f852e`, as the art, animation, UI, gameplay and balance reference. The 14.3.3 release includes the approved Đảo 08 composition and the selected monster designs. Work from the current files under `11/`. The URL is a location, not a build number. Compare changes against that exact baseline. Use only its in-game models, map, UI, timing and approved changes. Never import designs, screenshots or mechanics from deleted guides, older branches, history or variants.

`11/di-ban-cu/`, `11/low-poly/` and `11/dau-di-ban.html` serve Rách Dị Bản. Treat them solely as runtime dependencies. Keep their paths and progress bridges. File-name numbers in `11/choi/` identify modules. Never remove a dependency by its number. The aliases `/`, `/98/`, `/choi/` and `/tai/` lead to the active game. Keep `404.html` and the cache cleanup in `sw444.js`. Protect the `mvs-10.25/` namespace, previous saves and local accounts. Never clear player storage to repair a field.

## Rejected reference examples (Duy, 2 Jan 2027)
In Tiêu Bản Chiến, never use the grey hunting sprite `choi/assets/q444/foe-vo.png` for Vồ Mái Tôn in the red jar. Each specimen uses its card's cutout in `tieu-ban-chien/asset/the/` for the lobby, workshop, incubation and battle. Preserve the hunting assets in their own game mode. Verify the three decks and both jars with `node tests/binh1506.cjs`.

Do not use the rejected XUÂNVỀ “Đêm nay đội về” triptych or faux-creased “ALO MR QUÁI” poster, including their anime Dũng/Linh, overrendered human faces, glossy fantasy armor or conspicuous AI paper mockups, as art references, conditioning images, prompt sources or mood-board anchors. Quarantine them as rejected examples only; never use the rejected look to replace approved native characters, sprites, HUD, backgrounds or animations. The accepted in-game paper-cut/ink models and environments remain the reference. Photo-real alley research belongs to the separate CON HẺM LÀ CON THÚ project, not the 2.5D game.

For Thiên Mệnh Anh Hùng human form, Duy also rejected both local head expansion and face-only cheek/jaw resampling. Restore original source proportions, not individual facial feature warps; preserve the six-arm monster form.

## Retired gameplay mode (Duy, 2 Jan 2027, 03:46 ICT)
Remove the stand-alone Chụp ảnh dị thể / Săn ảnh activity permanently from QUẬN 444, including legacy shortcuts, tutorial, menu, city locations and photo pilot. Do not resurrect it from earlier builds or use its rejected visual assets as active references. Keep Dũng’s combat kit, in-world story, specimen loot, the nursery, card printing and already earned player receipts. Existing progress must not require the removed activity; do not erase save history. This does not apply to the separate CON HẺM LÀ CON THÚ project.

## Nursery UI reference (Duy, 1 Jan 2027)

Use [Vườn ươm](11/Art-direction/Vuon-uom.md) for the farm and specimen picker. Preserve the copper machinery, dark green estate, worn paper labels and four-card mobile view. Exclude the old loading screen, font mismatch and low-contrast names. Keep Đảo 08 and actor references in their existing roles.

## Monster art decisions (Duy, 30 Dec 2026)

Compare each proposed monster with its current release at the same in-game scale and camera distance. Check the catalogue, idle, run, wind-up and strike. Prefer a more imposing silhouette with stronger, legible detail in the face, teeth, armor and moving parts. Keep the earlier design when the new one reads shorter, smaller, weaker or loses its identifying details. Preserve improved articulation where it fits. Keep hitboxes, damage, timing and player scale unchanged by art decisions.

## Continuity and constraints

- The lead trio are Duy, Dũng and Linh. Duy calls the older Dũng “anh Dũng” and refers to himself as “em”. Use the current southern Vietnamese voice. Keep Bà Tư, Bảy Móc, both choices and the optional ending intact.
- Use Duy's actual model as the scale and line reference. Keep his human silhouette, green visor, orange scarf and anchored lure. Match the current green map, copper, dark ink, worn paper and game fonts. Keep Bà Tư and her cart as authored. No additional outline sharpening, blur or replacement limbs. Invulnerability blinks the foot ring. Keep the player opaque.
- Match the display scale of both forms. If the wings need more space, scale both forms together. Keep animation separate from strike timing. Preserve the original timings in sample(). Load full-size story art on demand and keep at most two backdrops. Touch devices default to GPU lighting off. Release replaced large canvases with Q37Nha. Avoid :has() on body, HUD and #viewport. Do not restore rejected ZzFX cues.
- In Xếp đội, group equal-size portrait windows by Q75.regions and keep Tất cả for all ten slots. Show U Nhi first, then An, 4.5 s each in their shared slot. Preserve the nine-second inspection loop at 24 fps. In Trụ sở, keep the seven roster pages, three leads on the first page, the single An & U Nhi slot on the second. Use U Nhi in all player-facing text. Preserve the internal form and asset identifiers for compatibility. Giấc Mơ Có Thật retains both forms. Use Q18Book.dress(i) on an outfit change so the original kit returns. Restoring a save is separate. Preserve the outfit binding and both Epic counters. Ambient harbor/street motions since 14.1 are presentation-only; keep the five original destinations, controls and save namespace. Use the compact HUD priority stack without changing notification content, sound or HP accounting.
- Since 13.9.3, `epic/combat.js` owns recovery and delayed hit origin. Keep the single native intent separate from borrowed skills. `nhip1393.js` only displays combat state. `gia-mau1393.js` accounts for HP and never charges it. `life72.js` validates the calendar. `tuyen75.js` owns the recruitment pin. Practice is temporary. Never award progress for trials.

## Portrait contract (14.2.1)
- Original heads use the 20 transparent sprite windows in portraits1421, extracted only from approved standing sprites by tools/portrait1421.py. Keep alpha; never assign a full-body pair or the old opaque legacy face to a head slot. QPortrait1421 distinguishes stand and head, and the permanent slot 8 remains anuni. Display U Nhi first, An as alternate.
- In CHỌN ĐỘI the one-, two- and three-character region cards share one measured square portrait. Actual human/monster body art has a common soles anchor, with Quái 175/172 of the human and the existing canonical actor scales; wider nonhuman forms fit intact rather than stretch/crop. Compare normal and evolved costumes under one shared scale. A new portrait regression must pass actual first-click HQ/roster, guest, unlocked, reload, pixel alpha and visual screen audits, not just DOM frame dimensions.

## Build and review

Edit `11/goc.html` and individual sources in `11/choi/`. Keep script order. Use the same version for the title, footer and v10-preview query. Run `npm install --prefix tools`, `python3 tools/gom.py`, then `python3 tools/gom.py --kiem`. Generated index, variant entry and gom files must match. Serve with `python3 -m http.server 8000` from the root. Open `/11/` and `/11/?thu=epic` with a separate test profile. Both must land at the normal entry. Test all ten loans in Trụ sở using Thử chiêu. See README.md for regression commands. Check phone portrait, landscape and desktop, motion settings and reload before publishing.

## 14.7.7 · chữ, khung nút, dẫn đường (1 Jan 2027, owner's request, branch until the owner says yes)
- Two typefaces only. Titles: `ChuDe1477.woff2`. Everything else (copy, buttons, HUD, canvas): `ChuHem1477.woff2`. Both are built from fonts already in the repo by `tools/chu1477.py`. All old family names are aliases in `v10-ui.css`; never write `system-ui`, `Arial` or a new face. "lêDUY" keeps its lower-case l and ê through a ligature.
- Painted plates are three-slice (`border-image ... 0 N fill`), never `background: ... 100% 100%` on a wide row. Red and green plates are for actions; list rows use the dark ticket.
- `#dan144` keeps one height for every tab. `dan144.js` owns the two roads (story / explorer), stored in `qt444-loi-ve-v1`. It reads game state and never writes it.
- `dan-duong1473.js` reveals one place on the island per visit for new profiles only (`qt444-dan-duong-v1`). Profiles that have played see everything.
- Street canvas must not use `willReadFrequently`: it moves drawing to the CPU.
- The owner asked for less shake: ordinary hits do not move the picture; heavy hits nudge it at most 1.15 px on phones (`juice444.js`).
- Test: `tests/loive1473.cjs`.

## 14.7.8 street, residents, picture cards (1 Jan 2027, owner)
- `v10-private/residents.js`: a new canvas is 300×150, exactly W*2 wide. Always compare width AND height before reusing a tile, or the person is cut in half.
- `v15-team.js`: at 260 px and below, a limb is drawn in wider strips and the same pose is pasted for body and reflection. One-row strips were most of the street's frame cost.
- Street paper boats are gone (owner). Do not bring them back. Ambient walkers keep to two pavement lanes, opaque, at the size of named residents.
- `xe-art99.js`: the riding plate must be checked for ink before its poses are cached; without a plate the walking hero is drawn.
- Any `display:…!important` on `#dialog` or `#titleScreen` must leave `.hidden` alone (the menu once showed beside HQ).
- Outfit picker: one row of picture cards (`dressCards`, `flipCard` in `skins444.js`). TB = tiêu bản in tight labels. `QTien999.gon` is for headers only, never for prices.

## 14.7.9 "xuất kích" 1 (1 Jan 2027, owner)
- Trigger word from the owner: when he says "xuất kích", split the work over several agents, research, find and fix what he did not ask for. Still ask before `main`, and propose artwork changes instead of making them.
- `Q38Nhip` (`v30-nhe.js`) paces every game loop; iOS frame times are treated as rounded to 1 ms. Do not add a second accumulator.
- Every source of shake obeys "Rung màn hình" (`q444-rung-v1`, Tắt/Nhẹ/Vừa). New shake must read the same level, settle to 0 and never stack.
- `the-gioi1479.css` is the shared UI kit (in layer `qmenu1464`): green = main action, red = going into a fight, leaving or resetting, iron ticket = secondary, brass gear = close, glass tube with green liquid = gauge. Use it for new panels.
- `hem-song1479.js`: street moments that react to a tap. No reward, text, sound or save.
- `iphone1479.js`: edge-swipe guard, remembered mute, stalled-audio wake, screen wake lock, persistent storage.
- Heights in fights and story: Duy 1.72, Dũng 1.67, Linh 1.65 (`ti-le999.js`, `v31-san-khau.js`).
- `tests/ban-nay.cjs` gives the current version; tests must not hard-code it.

## 14.8.0 alley as a weapon (1 Jan 2027, owner asked for bolder gameplay)
- `hem-vu-khi1480.js`: gas bottle, power cabinet, water drum, kẹo kéo speaker in ordinary hunts after the first one. Triggered by strikes, dashes, shots and enemy fire; they combine. Balance sits in `N` (share of max HP; bosses 3%). They never hurt the player, never touch coins, XP or rewards. Own random seed: do not use `q4R` there.
- Street gossip: two unnamed residents tell the best moment of the last hunt once (`street`). Lines are in `TALK`. Key `qt444-hem-vu-khi-v1`.
- `tay-cam1480.js`: `targets()` prefers the side the stick points to (order only); support taps are buffered 0.22 s.
- No new sound: the owner has not asked for combat sounds.

## 14.9.0 from the owner's 20-repo list (1 Jan 2027)
- Decisions per repo: `docs/GITHUB-20.md`. No library was added and no code copied. Do not port the game to a 3D engine.
- `tests/bot-choi.cjs` plays real hunts without cheats. Use it to check balance before and after changing combat numbers.
- `hat1490.js` draws all combat particles from one baked sheet (count and motion unchanged) plus a small glow for blasts and arcs.
- `nhac-tran1490.js`: the playing song goes through the speaker, dips after a blast, and turns dull below 25% HP. It adds no sound of its own.

## 15.0.0 Sạp Đồ Nghề (1 Jan 2027, owner)
- OWNER RULE: the stall never sells food. It may learn from Dave the Diver, but must differ through the city of Quận 444.
- `sap-nghe1500.js` (`QQuan1500`): kills in real hunts become gear by body shape (`STUFF`: slime = lamp, shell = helmet, wing = umbrella, tentacle = antenna), and up to 4 species per hunt are photographed. Win = all, loss = half.
- Customers never name the item: they tell their trouble (`ke`) and the player works out what helps. Photo customers show a silhouette; the player picks the right photo.
- Each evening the alley has one trouble (`NIGHT`). Selling 3 of the matching item clears it and the neighbours leave one extra alley object in the next ordinary hunt (`gift` / `take()`, placed by `enter` in `hem-vu-khi1480.js`).
- An item pays 3% of the rank's hunt coins, a photo 5%, +50% when quick: at most 51% a night, under the 90% side-job cap. No session of the day is spent. Stock, rank stamps, gift and sale cash are written together in `LD.sapNghe1500` (main save); the legacy `qt444-sap-nghe-v1` key remains a read-only migration backup, never summed or imported again after the main field exists.
- Ways in: result screen, "Kiếm việc làm", the cart in zone 0, the street map, the day-end line, and a street remark until the stall has been opened once. Item names and lines are DRAFT until the owner approves them.
- Heights (owner): Bé Hồng 1.10 m; evolved Dũng has exactly the human body scale, only added gear.
- Ngày 29 and the five "Đợi ghe" scenes are replayable from Kho Dị Bản (`portal()` in `rift11.js`). They write nothing to the save.
- Test: `tests/quan1500.cjs`.

## 15.0.7 · 02/01/2027 · Êm nhịp
- Duy duyệt bố cục 15.0.6; không làm lại giao diện. Chú Sáu bình kèo, nút đỏ tăng độ khó, không đổi thuật toán bốc hạng. Bỏ phim đến nơi lặp của kèo thường, giữ hướng dẫn lần đầu/cốt truyện.
- Migrate rung màn hình mặc định Tắt bằng q444-rung-v2, đồng bộ khóa cũ; cho phép người chơi chủ động bật. Đừng thêm lắc, lật/nhún cả bảng, auto zoom khi đổi kèo. Bảng hồ sơ cuộn trong khung, chuyển cảnh fade; giữ animation nhân vật và môi trường.
- Túi cứu thương dùng hình asset mới cùng ngôn ngữ paper-cut với Lá gỉ; không thay lượng hồi, miễn phí, hay quy tắc buff.

## 15.0.8 · 02/01/2027 · Đào đá
- Ảnh lỗi iPhone của Duy: mắc ở nút Vào xưởng. Không dùng màn bấm lần hai. Mở tự động từ Đào đá, tải tranh nền kết xuất từ chính bake() đã duyệt (không vẽ lại); giữ chuyển động và phần tương tác. Không chờ promise decode, font hoặc createImageBitmap. Có thể rời/thử lại khi thiếu tài nguyên, không ghi mất lượt/tiến trình. Dùng test dao-da1508.cjs.

## 15.1.0 · 03/01/2027 · Nhẹ máy (chủ game)
- **Đấu trường is removed from the game** (menu, Lối về, lessons). Duy also rejected a two-player duel: do not bring either back. `dau-truong999.js` stays only because Mắt Xanh and the rift duel run on `QArena999.launch`.
- Island: tapping a place zooms into the map and STOPS there; the place name and "Đi vào" stay at the bottom, and a second tap anywhere enters. No signs on top of the map itself (owner): the zoom is for looking at it. Never auto-enter again (`v16-zoom.js`). Synthetic clicks still go straight in.
- iPhone memory: on touch screens `v39-tai.js` opens only the title's own pictures while the title is up; the rest are fetched compressed into the browser cache and open once the player leaves the title. Code or tests that wait for `*.ready` on the title must call `Q39Tai.goi()` first. A new title picture must sit in `/island/`, `/team15/`, or have `fetchPriority='high'`.
- Touch starts at sharpness step 2 of 3 (`v30-nhe.js`) and never climbs back during a session.
- Card table, portrait: `ban1510.css` keeps both status plates under 70 px so the two fighters are fully visible; the lesson card is wide and low.
- Test: `tests/nhe1510.cjs`.
- Monsters walk around houses (`tim-duong1600.js`, `QDuong1600`): it wraps `moveO` and only bends a CHASE step when the body has no straight path to the player. Speed, damage and timing are untouched. Any new mover must go through `moveO`.
- Street junk with simple physics (`do-pho1600.js`, `QDoPho1600`): stools, foam boxes, cans, sandals, helmets. Visual only: never blocks, never hurts. Props are code-drawn in the ink style and await the owner's look.
- From the owner's list of 20 repos: engines (Godot, Unity, Bevy, Phaser, raylib, Babylon) are NOT adopted, because that means rebuilding the game. Ideas are borrowed one at a time in our own code.
