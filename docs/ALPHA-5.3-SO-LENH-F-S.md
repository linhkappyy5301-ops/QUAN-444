# Alpha 5.3 — Sổ lệnh F–S, nhiệm vụ nhạc hiếm, catalog nhạc QUÁI! Lê Duy

Nền: main 2a518e2 (Alpha 5.1) + PR #9 Alpha 5.2 (c536980) gộp nguyên vẹn. Mọi con số dưới đây là **đề xuất chờ Duy duyệt**.

## 1. Hợp đồng F–S (`dist/hopdong444.js`, nạp sau q444-frontier)
- Hai hạng tách riêng: **hạng nhà thám hiểm** = `ldRank()` theo XP (lưu trong `qt444-living-v1`, không đổi schema);
  **hạng hợp đồng** = `c.rank`/`c.ri` (độ khó). Giao diện ghi rõ "NHÀ THÁM HIỂM · HẠNG X" và "HỢP ĐỒNG Y".
- Bảng 3 ô, bốc hạng quanh hạng nhà thám hiểm; trần = hạng mình + 1. Luôn ≥2 hạng khác nhau và ≥1 hợp đồng không cao hơn hạng mình.
- Mỗi hợp đồng bốc thêm: khu, khách, kiểu, mục tiêu, điều kiện, **tin báo sự kiện** (đội tranh công / kho giấu / đột biến / radio /
  vùng nhiễu / yên ắng — sự kiện trong màn đúng như tin báo) và **biến thể** (thường / dị thể tinh nhuệ / nhiều tinh thể).
- Bảng số (sửa trong `H` của hopdong444.js):

| Hạng hợp đồng | F | E | D | C | B | A | S |
|---|---|---|---|---|---|---|---|
| Độ khó quái | .58 | .64 | .70 | .76 | .82 | .88 (như cũ) | 1.28 (như cũ) |
| XP | 35 | 45 | 55 | 66 | 78 | 90 (như cũ) | 180 (như cũ) |
| Xu | 30 | 40 | 52 | 62 | 74 | 85 (như cũ) | 165 (như cũ) |
| Mục tiêu so với mẫu A | 40% | 50% | 60% | 70% | 85% | 100% | mẫu S |

- Phân phối đo thật (3 000 bảng mỗi hạng, `tests/hopdong444.cjs`):
  F: F 57% · E 43% — E: F 33 · E 43 · D 23 — D: F 17 · E 28 · D 37 · C 19 — C: F 8 · E 16 · D 25 · C 34 · B 16 —
  B: F 5 · E 9 · D 15 · C 25 · B 32 · A 14 — A: E 5 · D 8 · C 16 · B 23 · A 33 · S 15 — S: D 6 · C 10 · B 20 · A 30 · S 35.
- Trùm chỉ có ở hợp đồng S (như cũ). Hợp đồng A/S cũ còn lưu giữa chừng vẫn ra đúng độ khó cũ.
- Băng "Đêm đầu tiên" (story444) giờ là hợp đồng hạng F.

## 2. Nhiệm vụ nhạc đặc biệt (`dist/bai444.js`)
- Bỏ mở VNDNA sau đêm đầu và chuỗi bài 1→9. 9 bài/map/trùm cũ thành **pool**; mỗi lần làm mới sổ lệnh có xác suất thay 1 ô bằng 1 bài
  (ưu tiên bài chưa hạ, không lặp bài vừa gặp). Không xuất hiện khi đang lọc theo hạng.
- Ngưỡng/tỉ lệ đề xuất: từ hạng nhà thám hiểm D: D 8% · C 12% · B 16% · A 20% · S 25% mỗi lần làm mới (đã đo, sai số <3%).
- Hạng hợp đồng của nhiệm vụ nhạc = hạng nhà thám hiểm (tối thiểu D); luôn 3 bản đồ + trùm. Thưởng = 1.6× XP, 1.5× xu của hạng đó + thưởng lần đầu cũ.
- Save riêng `qt444-bai-v1` thêm `seen` (bài đã gặp); thành tích cũ giữ nguyên. `?bai=all` = chế độ kiểm thử chọn tay 9 bài.

## 3. Nhạc = catalog QUÁI! Lê Duy (`dist/nhac444.js`, `dist/music444.js`)
- Bỏ bảng "Nhạc của tôi" (menu + tạm dừng), bỏ phím N. Nguồn duy nhất: `dist/nhac/danh-sach.txt` + file chính thức Duy cung cấp.
- Bản đồ bài hát chưa có file = **im lặng**, ghi "chờ audio của chủ dự án". File khai báo mà tải lỗi = tự chuyển về im lặng.
  Kiểm thử nội bộ: `?nhactam=1` bật lại nhạc tạm tổng hợp. Nhạc IndexedDB cũ của người chơi để nguyên, không phát.
- Chỗ khác (menu, trụ sở, hẻm, B3, giao chiến...) vẫn dùng nhạc nền cũ **cho tới khi Duy gán bài** trong danh-sach.txt — cần Duy chốt.

## 4. Menu và thẻ bài (`dist/alpha53.js`, `dist/alpha53.css`)
- Menu: bỏ bộ ba đứng trình diễn; khung "DỊ THỂ QUẬN 444" đổi chậm 6,5 s/ảnh (11 s nếu máy bật giảm chuyển động). Hiện dùng sprite dị thể
  sẵn có; khi `assets/menu/dithe.json` khai báo key art thì tự dùng key art. Màn chọn nhân vật giữ nguyên.
- Thẻ: `assets/the/danh-sach.json` khai báo artwork/khung mới cho từng id thẻ; thẻ chưa khai báo giữ giao diện cũ. Luật/chỉ số không đổi.

## 5. Cân bằng 3 MAIN — dữ liệu (chưa đổi chỉ số)
Chỉ số gốc (game.js): Duy HP 135, ATK 24, hồi 0.34 s (≈71 sát thương/s, đánh lan, tầm 86), tốc độ 150.
Dũng HP 115, ATK 23, hồi 0.44 s (≈52/s, 1 mục tiêu), tốc độ 136, đạn 360. Linh HP 110, ATK 26, hồi 0.45 s (≈58/s; tiến hóa bắn 3 tên ×0.68), tốc độ 159.

Máy tự chơi (24 lượt/ô, cùng hạt giống, cùng hỗ trợ, `/mnt/project-files/qa-alpha53/balance.cjs`), thời gian TB khi xong:

| | Duy | Dũng | Linh |
|---|---|---|---|
| Hợp đồng E | 7.7 s | 8.4 s | 6.3 s |
| Hợp đồng C | 7.7 s | 8.7 s | 6.4 s |
| Hợp đồng A | 12.1 s | 11.4 s | 9.5 s |
| Hợp đồng S (3 ải) | 27.0 s | 33.1 s | 22.1 s |
| Hạ trùm S | 12.9 s | 14.4 s | 9.3 s |
| Nhiệm vụ nhạc (trùm) | 5.6 s | 7.8 s | 4.7 s |

Nhận xét: Linh nhanh nhất mọi hạng (tầm xa + chạy nhanh + 3 tên khi tiến hóa). Dũng chậm nhất (sát thương/s thấp nhất, chạy chậm nhất, máu thấp thứ hai),
chậm hơn Linh 25–55% khi đánh trùm. Duy mất máu nhiều nhất (cận chiến) nhưng dọn đám đông tốt.
Giới hạn: máy chơi không né theo bản đồ, đôi lúc kẹt sau nhà (đã tách riêng), không đo cảm giác tay. Chưa test iPhone thật.

Đề xuất chờ Duy duyệt (chưa áp dụng): Dũng ATK 23→25 và tốc đạn 360→420, hoặc giữ ATK và cho ảnh chụp xuyên 1 mục tiêu;
Linh và Duy giữ nguyên tới khi Duy chơi thử cảm giác tay.

## 6. Chuẩn sprite đã xác minh trên runtime
Sheet thật duy nhất đang dùng: `assets/motion/duy-nguoi-attack.png` = **1536×227, 8 khung ngang, mỗi khung 192×227**, chân chạm đáy khung,
tâm ngang x≈96 (juice444.js `FW=192, FH=227`). Thông số cũ "192×208, pivot (96,202)" và "1536×1024 lưới 4×2" KHÔNG khớp runtime; dùng chuẩn 192×227 dải ngang.

## 7. Alpha 5.4 — Sài Gòn Dị Thể R1 (gói asset ChatGPT 17/12, `dist/saigon444.js` + `dist/saigon444-data.js`)
- Ảnh trong `dist/assets/saigon444/` (đổi PNG → WebP q88: 10,7 MB → 3,7 MB). Không chép `source/` atlas gốc và `tools/` của gói.
- 2 map thành ải trong Qua ải: HẺM KHÓI 444, BÃI XE VÔ CHỦ. 35% hợp đồng thường có 1 ải ngoài phố đổi sang 1 map này (đề xuất). Ép thử: `?map=hemkhoi` / `?map=baixe`.
- 12 công trình vẽ bằng ảnh; quán cơm / radio / sửa xe dùng như cửa hàng cũ. 12 NPC đứng idle + tên khi lại gần (chưa hội thoại).
- 9 dị thể mới chỉ ở 2 map này, dùng AI có báo trước sẵn có theo aiArchetype (jammer→Sứa Nhiễu, pounce→Vồ, sniper→Kim Tuyến, tank→Mai Sắt); máu/sát thương giữ của AI cũ, không dùng hpDraft. Hạng dị thể ≤ hạng hợp đồng + 1.
- Ông Thần Bếp Than (S) chưa dùng: cần chiêu trùm riêng, chờ Duy. Quét dị thể mới lưu `qt444-saigon-v1`, chưa có thẻ bài.
- Motion trong gói là biến dạng (nhún/co/lao) 4×5 khung 192×192, chân [96,188] — game vẽ đúng chuẩn đó; chưa phải motion vẽ tay 8 hướng.
