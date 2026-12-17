# QUẬN 444 · Alpha 5.9 · Xuân Về

Bản thử trên PR #10. Xem [hướng dẫn chơi và bàn giao 5.9](docs/ALPHA-5.9-XUAN-VE.md). Chọn nhân vật rồi bấm **P** để thử chiêu. Bấm **?** để xem phím. Người dẫn đi một mình, phím **1** và **2** gọi hỗ trợ.

# QUẬN 444 · Alpha 5.8 · Nhiễu sóng

Bản thử trên nhánh PR #10. Đọc [hướng dẫn 5.8](docs/ALPHA-5.8-NHIEU-SONG.md) và [skin Phương Linh 5.7.2](docs/ALPHA-5.7.2-LINH-SKINS.md) trước khi sửa. Giữ Phố Khối 2.5D, Xuân Về và các bản lưu. Nhiễu sóng là đề xuất nhiệm vụ riêng cho game.

## Ghi chú các bản trước

# QUẬN 444 — Alpha 5.1 "ÂM BẢN + ĐĨA 444" (bản chính thức trên `main`, 16/12/2026)

Chơi: GitHub Pages `https://linhkappyy5301-ops.github.io/QUAN-444/` (mở `dist/`), hoặc chạy máy nhà: `python3 -m http.server 8000 --directory dist`.

**Đã gộp vào bản này** (mọi nhánh trên GitHub tính tới 16/12): Alpha 4.0 gốc · UI cảm ứng Hẻm Máy (PR 1) · cân chiều cao + nhạc (PR 2, 3) · giao diện v2 (PR 4) ·
Field Kit + Chợ Đêm & Bến Hàng của ChatGPT (PR 5) · Qua ải (PR 6) · sheet đòn đánh Duy + 2 tranh khám phá của ChatGPT (nhánh motion-chatgpt).

| Có gì | Ở đâu trong game | Tài liệu |
|---|---|---|
| Đấu thẻ "Đấu điểm" 5 lượt (ChatGPT) | Trụ sở → Thẻ bài / Card Duel → ĐẤU ĐIỂM | `docs/ALPHA-4.1-Q444-FIELD-KIT.md` |
| Chợ Đêm Tôn Đản, Bến Hàng Số 7 + 4 quái Kim Tuyến, Vồ Mái Tôn, Mai Sắt, Sứa Nhiễu (ChatGPT) | bảng hợp đồng lần nào cũng có 2 khu này | `docs/ALPHA-4.2-FRONTIER.md` |
| Kỹ năng R / V, hồ sơ dị thể B (ChatGPT) | phím R V B hoặc nút trên màn | `docs/ALPHA-4.1-Q444-FIELD-KIT.md` |
| Qua ải: hợp đồng chia 1–3 ải nhỏ | mọi hợp đồng | `docs/QUA-AI-v4.2.md` |
| Cảm giác đánh, Ký ức kết tinh, xếp hạng, thử lại nhanh, mẹo | mọi hợp đồng | `docs/ALPHA-5.0-AM-BAN.md` |
| Cốt truyện "Âm Bản" 8 cuộn băng, 2 kết | sau mỗi hợp đồng | `docs/STORY.md` (bản nháp chờ duyệt) |
| **ĐĨA 444**: 9 bài Quái! Lê Duy = 9 bản đồ = 9 trùm | bảng hợp đồng, dải ĐĨA 444 (mở sau hợp đồng đầu; xem hết: thêm `?bai=all`) | `docs/DIA-444.md` (bản nháp chờ duyệt) |
| Nhạc thật của bạn: thả MP3/WAV, tự gắn theo tên bài | Tạm dừng → ♪ NHẠC CỦA TÔI, hoặc `dist/nhac/` | `docs/AUDIO.md` |
| **Điện thoại: map tràn toàn màn hình** cả dọc lẫn ngang, nút nhỏ trong suốt đè lên map | tự bật trên máy cảm ứng; xem thử trên máy tính: `?touch=1` | phần v3 trong `dist/ui444.css` |

Kiểm thử: `for t in tests/*.cjs; do node $t; done` (7 bộ: smoke, q444-next, q444-duel, q444-frontier, alpha5, bai444, ui-fit).
Bản gốc Alpha 4.0 vẫn còn trong lịch sử git (commit `e52a8a3`; `main` cũ trước khi gộp: `f4d2b21`).

---

# QUẬN 444 — Alpha 4.0 portable project

Snapshot of the actual public Alpha 4.0 game on 16 December 2026, source commit 540c6fb2b79aef0b9ce5c9c98ab78d6768debd1b. Git history and hosting-specific configuration/credentials intentionally excluded. All files needed for local gameplay are in dist/. The live game's saved progress remains in each player's browser on the existing origin and is not exported here. The published URL is not modified by editing this downloaded copy.

## Run
1. Extract ZIP; open this directory in your IDE or Claude Code. No npm install is required.
2. With Python 3 installed, run `python3 -m http.server 8000 --directory dist` from this folder (Windows may use `py -m http.server 8000 --directory dist`).
3. Open http://localhost:8000. To deploy independently, publish the dist/ directory using a static web host under your own account. Preserve the asset folder structure and relative paths.
4. Click Start / Bắt đầu chơi to unlock audio. The game is single-player with browser localStorage persistence.

## Pass to another AI
- Claude Code: open the extracted root, then run `claude` (requires Claude Code setup and authentication). CLAUDE.md contains context for each session. The first request: "Read CLAUDE.md and README.md, inspect the current project, run smoke tests and launch the local preview. Preserve Alpha 4.0 and propose a focused next iteration; do not rewrite from scratch."
- Claude web Projects / other chat AI: upload the standalone companion QUAN-444-ALPHA-4.0-AI-HANDOFF.md or the instructions and source files individually. For full executable asset access, put this extracted folder in a private GitHub repository you control, connect that repository, or use a coding environment that can read the local folder. Don't assume chat's document attachment support is the same as an editable project workspace.
- For another AI coding tool, use CLAUDE.md as project instructions. Keep the folder structure. Do not mix current code with historical spec as if the latter were newer.

## Verification
Run `node tests/smoke.cjs` from this folder, with Node.js installed. In addition, test the UI flow manually. Current smoke tests cover maps/objective path reachability, 400 generated A/S contracts, movement/combat, support, geometry drawing, reward persistence and duplicate reward protection. Prior browser QA demonstrated a real played contract, scan, evolution and flash support—not every contract or mobile phone model.

## Materials
dist/: exact current source + every runtime asset (images/portraits/sprites, soundtrack, fonts/licenses).
docs/: historical comprehensive Alpha 3.0 requirements; current CLAUDE.md supersedes contradictions.
art-reference/: retained concept art and portrait atlas; not part of the game runtime.
tests/: existing smoke checks.
MANIFEST.sha256: per-file checksums (excludes itself).

## UI "Hẻm Máy" (mobile touch layer, Dec 2026)
- `dist/ui444.js` + `dist/ui444.css` load last and wrap `update/draw/updateHUD/ui/pause` without editing older files. Remove the two tags in `index.html` to roll back.
- Touch: floating joystick (left), tap-to-move with path finding, push to edge = sprint, context A button, right-thumb skill cluster (Đánh/Lướt/Nhảy/Quá tải + Túi/Đội), hold any skill for live info, hold RÚT 1 s to retreat. Portrait used a lower "bảng máy" panel until v3 (Dec 2026); now both orientations are full-screen with floating controls.
- Quest tracker pill (top centre): tap/swipe to expand, ⌖ to pin, hold to auto-walk; breadcrumb dots, beacon and edge arrow.
- Movement style toggle in pause menu (or key G): Tự do (approved free 8-direction, default) / Theo ô (44-unit tile steps). Stored in localStorage `qt444-ui`, separate from the save.
- New title font `assets/q444-gaisat.ttf` (Grenze Gotisch OFL + procedural spikes, full Vietnamese; script in `tools/spikefont.py`). Frames in `assets/ui/*.svg` are original.
- Desktop extras: T toggles tracker, G toggles movement style. Add `?touch=1` to the URL to preview the touch layout on desktop.

## Giao diện v2 (font thống nhất + cảnh menu)
- Một họ chữ duy nhất: Barlow Condensed (OFL) cho chữ thường/nút/nhãn (`assets/q444-ui-*.ttf`), tiêu đề dùng "Q444 Gai Sắt 2" (Barlow Condensed Black Italic + gai thép, `tools/spikefont.py`). Tên chữ cũ QPunk/QGothic/QBody được trỏ về cùng họ trong `ui444.css`. Không gai trên Ư/Ơ, S, và không gai hướng lên chỗ có dấu.
- Menu: cảnh "anh em Quận 444 đi khám phá" ghép từ sprite đã duyệt (không vẽ lại nhân vật), chiều cao theo tỉ lệ của PR cân chiều cao (người 75, Dũng 76, Linh 75), mưa canvas, đèn pin, đèn flash máy ảnh, biển neon.
