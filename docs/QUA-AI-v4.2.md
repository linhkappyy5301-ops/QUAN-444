# QUẬN 444 · v4.2 "QUA ẢI" — ghi chú thiết kế

Yêu cầu của chủ dự án (16/12/2026): bản đồ đang quá to; chuyển sang kiểu **đi qua từng ải nhỏ**
(tham khảo cấu trúc chung của thể loại roguelike theo phòng, KHÔNG sao chép hình, tên, màn hay bố cục của game nào),
mỗi ải 0–2 công trình, số ải theo độ khó (tối đa 3), quái đa dạng hơn (bắn xa, bay, vồ), công trình sáng tạo hơn,
và cách chèn nhạc riêng. Bối cảnh phải giữ chất Quận 444; ảnh nền vẽ thêm (ChatGPT) sẽ được đưa vào sau.

## Cấu trúc hợp đồng
| Hợp đồng | Số ải |
|---|---|
| A (nghiêm trọng) | 1 ải, hoặc 2 ải nếu tổng mục tiêu ≥ 8 |
| S (nguy cấp) | 2 ải, hoặc 3 ải nếu tổng mục tiêu ≥ 15 |
| S có boss Mồm Cống | luôn 3 ải, boss ở ải cuối |

- Mỗi ải là một **khoảng sân kín** (~1/4 diện tích bản đồ cũ): tường sau, lan can trước, cửa vào bên trái, **cửa ải** bên phải.
- Mục tiêu hợp đồng (tinh thể, tiêu bản, số dị thể) được **chia đều** cho các ải. Mỗi ải có thêm 1 tinh thể dự phòng.
- Dị thể ra **theo đợt** (vòng đỏ báo trước chỗ xuất hiện). Hết đợt 1 → đợt 2.
- **Cửa ải mở** khi: hết dị thể + đủ phần tinh thể/tiêu bản của ải đó. Qua ải được +20 HP và đầy năng lượng.
- Hợp đồng ở cống B3: ải đầu là đường phố có **nắp cống** dẫn xuống, các ải sau ở B3.
- Ải cuối: cổng thoát như cũ (cần đủ mục tiêu + dọn sạch ải). Thưởng, save `qt444-living-v1`, sự kiện Kính Gỉ, AI hỗ trợ giữ nguyên.

## Tên ải (bối cảnh riêng của Quận 444)
Phố: Hẻm Tôn Đản · Ngã Ba Chợ Đêm · Sân Chung Cư · Bãi Giữ Xe · Mé Kênh Đen.
B3: Đường Ống Chính · Phòng Bơm Cũ · Bể Lọc Ngầm · Hầm Xả Mồm Cống (boss).
Mỗi ải có nền, vạch sơn, tường sau và cảnh xa khác nhau.

## Công trình (không lặp trong cùng một hợp đồng)
Phố: Trạm Radio 444 (cột ăng-ten, sóng nháy) · Tiệm Sửa Xe (xe máy, chồng lốp) · Quán Cơm Sườn (bếp than bốc khói, ghế nhựa)
· Tiệm Rửa Ảnh (đèn phòng tối đỏ) · Tiệm Cầm Đồ (song sắt, chuồng cọp) · Chung Cư 444 (mẫu cũ đã duyệt) · Tháp Nước Cũ · Trạm Biến Áp.
Quầy rong (không tính vào 0–2 công trình): Cà Phê Cóc (dù, ghế nhựa) · Xe Nước Mía.
B3: Trạm Bơm · Bể Lắng · Tủ Điện Cao Thế.
Các cửa hàng có chức năng (cơm sườn, radio, sửa xe, cà phê, rửa ảnh, cầm đồ, nước mía) vẫn bấm E để dùng như cũ.
Vật cản thấp để núp đạn: thùng phuy, thùng xốp, xe máy hỏng, rào bê tông, túi rác; B3: ống bê tông, thùng hóa chất, pallet.

## Dị thể mới (tên tạm, chờ chủ dự án duyệt)
| Tên | Kiểu | Cách đánh | Báo trước |
|---|---|---|---|
| Ốc Phun | bắn xa | giữ khoảng cách, phun 3 viên axit tỏa quạt | ống phun sáng + vạch ngắm xanh chấm |
| Dơi Ăng-ten | bay | lượn vòng quanh người chơi rồi bổ nhào | dấu "!" + rung 0,5 giây |
| Chó Sắt | vồ | áp sát, khom người rồi vồ một đoạn dài | mũi tên đỏ trên đất 0,6 giây; sau cú vồ đứng thở (dễ đánh) |
Quái bò và quái bay cũ vẫn giữ. Sprite quái mới là pixel art gốc vẽ bằng code (thay được bằng ảnh vẽ tay sau).

## Nhạc của bạn
1. **Trong game**: Menu hoặc Tạm dừng → **♪ NHẠC CỦA TÔI** → **THÊM BÀI TỪ MÁY**. Chọn chỗ phát cho từng bài
   (Menu, Trụ sở, Ngoài phố, Cống B3, Đánh nhau, Đánh trùm, Đánh bài), nghe thử, xóa, chỉnh âm lượng riêng,
   hoặc bật "chỉ phát nhạc của tôi". Bài lưu trong trình duyệt (IndexedDB `qt444-nhac`), không gửi đi đâu.
2. **Thư mục** (ai mở game cũng nghe): chép MP3 vào `dist/nhac/`, thêm dòng vào `dist/nhac/danh-sach.txt`:
   `ten-file.mp3 | pho, b3 | Tên bài`.
Bài của bạn được ưu tiên phát trước rồi xoay vòng cùng nhạc có sẵn (phím N đổi bài như cũ).

## File
- `dist/stages444.js` (mới, nạp ngay sau district25.js): ải, bố cục, công trình, quái mới, cửa ải, bản đồ nhỏ.
- `dist/nhac444.js` (mới, nạp sau music444.js) + `dist/nhac444.css`, `dist/nhac/danh-sach.txt`.
- `dist/stages444.css`: thanh "ẢI 1/3" và bảng tên ải.
- `dist/district25.js`: thêm 1 móc nhỏ trong vòng lặp quái để quái mới tự điều khiển.
- `dist/ui444.js`: đi bằng chạm né vật cản chuẩn hơn (bán kính 17 cho khớp va chạm).
- `tests/smoke.cjs`: kiểm tra 160 kế hoạch ải, 40 hợp đồng × từng ải đều đi tới được mọi mục tiêu, chơi qua 3 ải có boss.

## Chưa làm / đề xuất
- Ảnh nền vẽ tay (ChatGPT) cho từng ải: chỗ cắm sẵn là `q4Backdrop()`.
- Ảnh quái vẽ tay thay cho sprite code; cân bằng máu/sát thương sau khi chơi thử thật.
- Phòng thưởng / phòng cửa hàng riêng giữa các ải nếu muốn.
