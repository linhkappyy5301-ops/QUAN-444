# QUẬN 444 · FILE BÀN GIAO CHO CHATGPT (Alpha 5.1 "ÂM BẢN + ĐĨA 444")

> Ngày: 16/12/2026 · Viết bởi Claude (Claude Code) cho ChatGPT · Chủ dự án: Duy, nghệ sĩ **QUÁI! lêDUY**, chủ thế giới hư cấu Quận 444.
> Chủ dự án viết tiếng Việt và **không rành GitHub**: hãy trả lời bằng tiếng Việt, giải thích từng bước thật đơn giản.

---

## 0. Đọc gì trước (theo thứ tự)

Repo công khai: **https://github.com/linhkappyy5301-ops/QUAN-444** · nhánh chính thức: **`main`** (commit `2a518e2`).
Bản chơi: **https://linhkappyy5301-ops.github.io/QUAN-444/** (tự chuyển sang `dist/`).

Link thô (raw) để đọc trực tiếp:

| File | Link thô |
|---|---|
| File này | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/HANDOFF-CHATGPT.md |
| Luật dự án (quan trọng nhất) | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/CLAUDE.md |
| Tổng quan | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/README.md |
| Alpha 5.0 Âm Bản (điểm yếu đã sửa, độ khó, save) | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/docs/ALPHA-5.0-AM-BAN.md |
| ĐĨA 444 (9 bài = 9 map = 9 trùm) | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/docs/DIA-444.md |
| Cốt truyện Âm Bản (8 băng VHS) | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/docs/STORY.md |
| Qua ải (1–3 ải mỗi hợp đồng) | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/docs/QUA-AI-v4.2.md |
| Field Kit 4.1 (phần ChatGPT làm) | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/docs/ALPHA-4.1-Q444-FIELD-KIT.md |
| Chợ Đêm & Bến Hàng 4.2 (phần ChatGPT làm) | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/docs/ALPHA-4.2-FRONTIER.md |
| Nhạc | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/docs/AUDIO.md |
| HTML (thứ tự script) | https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/dist/index.html |

Mã nguồn từng module: `https://raw.githubusercontent.com/linhkappyy5301-ops/QUAN-444/main/dist/<tên-file>.js`.
`docs/ALPHA-3.0-historical-spec.md` là **lịch sử**, đã bị thay thế ở nhiều điểm (chọn hợp đồng F–S, giọng đọc, side-view): đừng làm theo nó khi mâu thuẫn với CLAUDE.md.

---

## 1. Game là gì (một đoạn)

**QUÁ TẢI: QUẬN 444** là game hành động khám phá 2.5D chạy trên trình duyệt (HTML/CSS/JS thuần + Canvas 2D, không cần cài gì, không thư viện ngoài, không server). Sài Gòn hư cấu về đêm: hẻm hẹp, bê tông ướt, neon xanh, hổ phách, đỏ đất, chữ Việt. Đi tự do 8 hướng trên mặt đất x/y, nhảy trục z, nhà là khối hình học 3D thật chiếu xiên, nhân vật là sprite pixel 2D billboard. Vòng chơi: menu → chọn 1 MAIN trong bộ ba (2 người còn lại là SUPPORT gọi tạm) → bảng hợp đồng A/S → xuất kích → qua 1–3 ải → rút lui → trụ sở (thưởng, nâng cấp, thẻ, quan hệ) → chọn MAIN tiếp.

---

## 2. LUẬT KHÔNG ĐƯỢC ĐỔI

1. **Không xây lại từ đầu.** Tiếp tục đúng mã hiện có trên `main`. Không thay giao diện bằng bản tạm, không âm thầm xóa lối chơi có sẵn.
2. **Bộ ba nhân vật đã duyệt, giữ nguyên tạo hình, chiều cao, tính cách:**
   - **Lê Duy** (1m72, cao nhất): người = kính, tóc đen, áo khoác olive, hoodie tối, **khăn cam cháy**, quần túi hộp, bốt. Dạng quái = đầu sói gai đen xám, **tấm visor xanh (không phải mắt)**, ánh mắt đỏ, **mồi câu kiểu cá lồng đèn gắn trên trán, cong về trước**, răng, khăn cam, giáp đốt kim loại viền đỏ, máy/ống ở vai trái. Bắt đầu là người, chỉ hóa quái khi đánh trúng đủ và đầy thanh tiến hóa. Cận chiến máu/sắt. Tính cách: tham vọng, thích khám phá.
   - **Lâm Chí Dũng / Khứa Dũng** (~1m67): nhiếp ảnh gia, kính, máy ảnh. Tiến hóa = **Thợ Săn Khung Hình** (ống kính, bo mạch hở, headset cơ khí, dây cáp, vẫn giữ mặt người). Hỗ trợ: nháy flash tăng sức đánh/tốc độ/tiến hóa, tối đa 3 tầng. MAIN đánh xa bằng máy ảnh. Tính cách: hài, thân thiện, thích ghi lại.
   - **Phương Linh** (1m65): tóc đen, kính, cung thủ. Tiến hóa = **Tiên Nữ F** (pha lê đá mặt trăng **xanh pastel/trắng**, nhẹ như tiên, cung). Hỗ trợ đặc trưng **Thạch Anh Trắng**: khiên pha lê trắng + đóng băng. MAIN bắn tên pha lê. Tính cách: kế hoạch, ổn định, an toàn.
   - Chỉ 3 người này, **không thêm thành viên thứ tư**, không đổi canon khi chưa được chủ dự án duyệt.
3. **Không giọng đọc / thuyết minh / tổng hợp giọng nói.** Chỉ chữ (phụ đề, thoại).
4. **Không chép game khác** (chủ dự án dặn riêng: không chép Soul Knight hay bất kỳ game nào). Chỉ lấy cảm hứng ở mức ý tưởng, làm bản riêng của Quận 444. Không dùng texture/asset có bản quyền; chỉ vẽ/viết mới.
5. **Nhạc:** không tải/rip Spotify, YouTube. Nhạc thật do người chơi tự thả vào ("Nhạc của tôi"). Chỉ dùng tên bài phát hành **đã xác minh** của nghệ sĩ.
6. **Save:** khóa chính `qt444-living-v1` giữ nguyên cấu trúc, chịu được save cũ/hỏng, **không bao giờ xóa tiến độ người chơi âm thầm**.
7. **Thứ tự script không được đảo** (xem mục 4). Test `tests/alpha5.cjs` và `tests/bai444.cjs` kiểm tra điều này.
8. **Điện thoại:** map phủ **toàn màn hình** cả dọc lẫn ngang, nút nhỏ trong suốt đè lên map (joystick trái dưới, cụm nút tròn phải dưới, thanh trên mỏng). **Không quay lại kiểu chia đôi "map trên / bảng dưới".** Máy tính giữ 960×540.
9. **Font:** một phong cách thống nhất, ưu tiên đọc được, tiếng Việt có dấu không bao giờ vỡ (Barlow Condensed + tiêu đề "Q444 Gai Sắt 2").
10. **Cần hỏi chủ dự án trước khi:** đổi tạo hình đã duyệt, nhân vật chính, canon, chỉ số, tên NPC, lore mới, luật thẻ bài, đổi nền tảng/engine (WebGL/Three.js/Godot), kiếm tiền.

---

## 3. Bản hiện tại có gì (main = Alpha 5.1)

| Hệ thống | Ở đâu trong game | File chính | Ai làm |
|---|---|---|---|
| Lõi 2.5D: đi 8 hướng, nhảy, đánh, lướt, quét, tiến hóa, hỗ trợ, va chạm, mái nhà trong suốt | mọi hợp đồng | `district25.js` | bản gốc 4.0 |
| Hợp đồng A/S (25 mẫu gốc + 8 mẫu 4.2), lọc/đổi/ngẫu nhiên, 18 NPC khách, 7 cửa hàng | bảng hợp đồng | `contracts25.js`, `living.js` | bản gốc 4.0 |
| Trụ sở, phần thưởng, nâng cấp, thẻ, quan hệ, sự kiện đội đối thủ | sau hợp đồng | `living.js` | bản gốc |
| UI cảm ứng "Hẻm Máy": joystick, chạm để đi, cụm nút, thanh nhiệm vụ, kiểu đi Tự do / Theo ô (phím G) | điện thoại, `?touch=1` trên máy tính | `ui444.js/.css` | Claude PR 1, 4, 7 |
| Cân chiều cao nhân vật (Duy > Dũng > Linh, bảng `Q444_SPRITE`) | mọi nơi | cuối `district25.js` | Claude PR 2 |
| Nhạc theo bối cảnh (menu/trụ sở/hẻm/B3/giao chiến/trùm/đấu thẻ/thắng/thua), phím N đổi bài | mọi nơi | `music444.js` | Claude PR 3 |
| **Qua ải**: hợp đồng chia 1–3 ải nhỏ (A 1–2, S 2–3, trùm 3), cửa ải, đợt quái, 3 quái mới Ốc Phun / Dơi Ăng-ten / Chó Sắt (tên tạm) | mọi hợp đồng | `stages444.js` | Claude PR 6 |
| **Field Kit 4.1**: kỹ năng R/V riêng từng nhân vật, hồ sơ dị thể (B), cư dân/nhà nghiên cứu/thợ săn, đấu thẻ "Đấu điểm" 5 lượt 16 thẻ | phím R V B; Trụ sở → Thẻ bài → ĐẤU ĐIỂM | `q444-rules.js`, `q444-next.js` | **ChatGPT** |
| **Alpha 4.2**: map Chợ Đêm Tôn Đản + Bến Hàng Số 7, 4 quái Kim Tuyến, Vồ Mái Tôn, Mai Sắt, Sứa Nhiễu | bảng hợp đồng luôn có 2 khu này | `q444-frontier.js`, `assets/q444/foe-*.png` | **ChatGPT** |
| Sheet đòn đánh Duy dạng người + 2 tranh cảnh khám phá | combo 3 đòn của Duy; cảnh cốt truyện | `assets/motion/duy-nguoi-attack.png`, `assets/story/*.webp` | **ChatGPT** (nhánh motion-chatgpt) |
| "Nhạc của tôi": người chơi thả MP3/WAV, tên file chứa tên bài tự gắn vào map | Tạm dừng → ♪ NHẠC CỦA TÔI, hoặc `dist/nhac/danh-sach.txt` | `nhac444.js` | Claude |
| **Cảm giác đánh**: khựng đòn, rung, số sát thương, chí mạng, combo, xếp hạng S–D, thử lại nhanh (R), mẹo theo ngữ cảnh | mọi hợp đồng | `juice444.js` | Claude 5.0 |
| **Ký ức kết tinh**: chọn 1/3 nâng cấp tạm đầu hợp đồng và sau mỗi ải (20 loại) | mọi hợp đồng | `kyuc444.js` | Claude 5.0 |
| **Cốt truyện Âm Bản**: 8 cuộn băng VHS, lựa chọn có đồng hồ, dân số 4.444, trả ký ức, 2 kết | sau mỗi hợp đồng | `story444.js` | Claude 5.0 (**nháp**) |
| **ĐĨA 444**: 9 bài thật của Quái! Lê Duy = 9 map 3 ải + 9 trùm vẽ bằng code, có pha 2 và bẫy riêng | dải ĐĨA 444 trên bảng hợp đồng (mở sau hợp đồng đầu; xem hết: `?bai=all`) | `bai444.js/.css` | Claude 5.1 (**nháp**) |

9 bài ĐĨA 444 (tên thật đã xác minh): VNDNA · tại vì sao? · RẮN ĐEN FREESTYLE! · TẾT ĐẾN RỒI! · SAO BĂNG XÉ TRỜI! · SAVE MY SOUL! · XÁC THIÊN THẦN! · CÚI XUỐNG! (tận thế rồi) · THẦN CHẾT KHÔNG CÓ MIỆNG!. Tên trùm, tên map, chiêu là **đề xuất chờ duyệt** (mảng `SONGS` đầu `bai444.js`).

**Điều khiển máy tính:** W/A/S/D hoặc mũi tên · Space nhảy (2 lần = nhảy cao) · J đánh (giữ) · K/Shift lướt · E quét/tương tác · F tương tác ép · 1/2 gọi hỗ trợ · Q tiến hóa · R/V kỹ năng · B hồ sơ · T thanh nhiệm vụ · G kiểu đi · N đổi nhạc · M tắt tiếng · Esc tạm dừng.

---

## 4. Kiến trúc mã

Game tĩnh trong `dist/`. Các module **nạp sau bọc (wrap) hoặc ghi đè hàm của module trước**, nên thứ tự là sống còn:

```
living → game → contracts25 → district25 → stages444 → ui444 → q444-rules → q444-next → q444-frontier
→ music444 → nhac444 → bai444 → juice444 → kyuc444 → story444
CSS: style → living → district25 → ui444 → stages444 → nhac444 → q444-next → alpha5 → bai444
```

- `game.js` còn mã side-view cũ nhưng bị ghi đè lúc chạy: **đừng bật lại hàm cũ**. `contracts25.js` ghi đè phần hợp đồng/giọng nói cũ.
- `district25.js` khởi động vòng lặp chính; `stages444.js` ghi đè `clearAt/loadLevel/drawGround/drawBuilding/mob25/drawMinimap/ldReady/collect`; móc ảnh nền sau này: `q4Backdrop()` trong `stages444.js`.
- `ui444.js`: `u4Fit` chỉnh khung vẽ theo màn điện thoại (`VW/VH` là `let`).
- Thêm tính năng mới = **tạo module mới** (ví dụ `dist/ten-moi444.js`), nạp đúng chỗ trong `index.html`, cập nhật danh sách thứ tự trong `tests/alpha5.cjs` + `tests/bai444.cjs`. Gỡ = xóa thẻ script. Tránh sửa sâu file cũ.
- Asset ở `dist/assets/` (ảnh, sprite, chân dung NPC, MP3, font + giấy phép OFL). `art-reference/` chỉ để tham khảo, không phải runtime.

**Khóa lưu trữ** (localStorage): `qt444-living-v1` (save chính, không đổi schema) · `qt444-best` · `qt444-ui` · `qt444-music-v1` · `qt444-hint-v1` · `qt444-grade-v1` · `qt444-story-v1` · `qt444-bai-v1` · `qt444-dossier-v2` · `qt444-nhac-v1`; IndexedDB `qt444-nhac` (nhạc người chơi). Khóa mới phải là khóa riêng, chịu dữ liệu hỏng.

---

## 5. Chạy và kiểm thử

```sh
python3 -m http.server 8000 --directory dist     # mở http://localhost:8000
for t in tests/*.cjs; do node $t; done            # 7 bộ test
node --check dist/<file>.js                       # kiểm cú pháp
```
- 7 bộ test: `smoke`, `q444-next`, `q444-duel`, `q444-frontier`, `alpha5`, `bai444`, `ui-fit`. **Ngày 16/12/2026 trên `main` (2a518e2): cả 7 đều qua.**
- Đã thử bằng trình duyệt tự động (Chromium): máy tính 1280×720, điện thoại ngang 844×390, dọc 390×844, 0 lỗi console.
- Trên máy tính, thêm `?touch=1` để xem giao diện cảm ứng; `?bai=all` để mở tạm cả 9 trùm.
- **Chưa thử trên điện thoại thật**; cân bằng mới chỉ kiểm bằng máy + vài lượt chơi ngắn. Nói rõ điều gì đã/chưa test.

---

## 6. Việc còn dở (đang chờ)

1. **Motion nhân vật**: chủ dự án tự tạo ảnh motion bằng ChatGPT từ file PDF tổng rồi gửi về. Hiện mới gắn `duy-nguoi-attack.png`. Chuẩn: ô 192×208, điểm chân (96,202); sheet 1536×1024 = 4×2 ô; tên file `<duy|dung|linh>-<nguoi|quai|thuong|tienhoa>-<motion>.png` (motion: idle, run, attack, dash, hurt, death, evolve…). Phải giữ đúng tạo hình đã duyệt và chiều cao Duy 1m72 > Dũng 1m67 > Linh 1m65.
2. **Bộ sprite R2** (73 khung Duy dạng quái: idle/run/jump/wave/failed…) chưa đưa vào game (không có attack/hurt/evolve).
3. **File MP3 nhạc thật của Quái! Lê Duy** chưa gắn: chờ chủ dự án gửi file + link Spotify/YouTube chính thức. Cách gắn: chép vào `dist/nhac/` và bỏ `#` ở dòng tương ứng trong `dist/nhac/danh-sach.txt`.
4. **Chờ duyệt**: tên/thiết kế 9 trùm ĐĨA 444, cốt truyện Âm Bản (tên cư dân, Ban Điều Phối/Ban Giải Tỏa, sự thật tinh thể), tên quái Ốc Phun/Dơi Ăng-ten/Chó Sắt, chỉ số và luật thẻ đấu điểm, tên/tính cách 18 NPC (tạm).
5. **Ảnh nền** do chủ dự án vẽ bằng ChatGPT sẽ gửi sau (móc `q4Backdrop()`).
6. Thử trên điện thoại thật (iPhone/Android), hiệu năng máy yếu.

---

## 7. Lộ trình đề xuất (đề xuất, chưa được duyệt)

1. **Gắn motion mới** khi chủ dự án gửi ảnh: cắt sheet theo chuẩn mục 6, bảng tra theo trạng thái (idle/run/attack/dash/hurt/evolve), 4 hoặc 8 hướng nếu có; giữ sprite cũ làm dự phòng.
2. **Thành phố có chiều sâu hơn**: mặt tiền nhà riêng từng khu, ban công, dây điện, bảng hiệu chữ Việt, phản chiếu neon trên nền ướt, đời sống phố (xe máy đỗ, quán cóc), B3 công nghiệp riêng. Không lặp khối giống nhau.
3. **Trùm và quái** có dấu báo rõ hơn, sprite riêng cho từng quái (thay việc dùng lại sprite crawler/boss).
4. **Nội thất cửa hàng** vào được (7 tiệm), NPC đi lại, sự kiện có trọng số, thêm đội đối thủ.
5. **Xuất/nhập save** (file), kiểm thử điện thoại thật, hiệu năng.
6. Chỉ cân nhắc đổi engine (WebGL/Three.js/Godot) khi chủ dự án đồng ý.

---

## 8. Quy tắc làm việc cho ChatGPT

1. **Mỗi lúc chỉ một AI sửa code.** Trước khi làm, hỏi chủ dự án xem Claude có đang sửa không. Luôn lấy bản mới nhất của `main` trước khi bắt đầu.
2. **Làm trên nhánh riêng** (ví dụ `chatgpt/<ten-viec>`), mở Pull Request vào `main`; **không đẩy thẳng vào `main`**. Mỗi PR nhỏ, một việc, có thể hoàn tác.
3. Đọc mã bằng link thô `raw.githubusercontent.com/.../main/...` (mục 0). Nếu không truy cập được GitHub, xin chủ dự án tải file ZIP của repo (nút **Code → Download ZIP**) rồi gửi.
4. Chạy cả 7 bộ test trước khi mở PR; thêm test cho tính năng mới. Báo rõ: file nào đã đổi, test nào đã chạy, phần nào là **đã làm** và phần nào chỉ là **đề xuất**.
5. Cập nhật `README.md` (bảng "Có gì") và một file trong `docs/` cho mỗi tính năng lớn; nếu đổi thứ tự script thì sửa CLAUDE.md + 2 test thứ tự.
6. Giữ tiếng Việt có dấu đúng ở mọi chữ trong game. Không thêm thư viện ngoài, CDN, API trả phí, server.
7. Không ghi mật khẩu, API key, thông tin cá nhân vào repo. Không tuyên bố "đã lên mạng" nếu chưa kiểm tra trang GitHub Pages thật.
8. Khi chủ dự án hỏi "gộp vào" thì giải thích đơn giản: vào tab **Pull requests** trên GitHub → mở PR → nút xanh **Merge pull request** → **Confirm**. Khoảng 1–2 phút sau GitHub Pages cập nhật.

---

## 9. Lịch sử ngắn

- `e52a8a3`: Alpha 4.0 gốc (chưa chỉnh). `f4d2b21`: `main` cũ trước khi gộp.
- PR 1 UI Hẻm Máy · PR 2 cân chiều cao + 4 bài nhạc · PR 3 bộ chọn nhạc · PR 4 giao diện v2 · PR 5 Field Kit 4.1 + 4.2 (ChatGPT) · PR 6 Qua ải · nhánh motion-chatgpt (ChatGPT) · PR 7 Alpha 5.0 Âm Bản + 5.1 ĐĨA 444 + điện thoại toàn màn hình. Tất cả đã gộp vào `main` ngày 16/12/2026.
