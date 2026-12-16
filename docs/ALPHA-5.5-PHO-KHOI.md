# Alpha 5.5 · PHỐ KHỐI + CHUYỆN KỲ DỊ (16/12/2026)

Yêu cầu của Duy: tòa nhà dạng khối 3D (cảm hứng cách dựng phố bằng khối hộp, nhân vật 2D đứng trước — không chép asset/bố cục của game nào), mật độ nhà tùy tính chất địa điểm; menu có slide kể chuyện kỳ dị Quận 444 kèm hình.

## 1. Tòa nhà khối 3D — `dist/khoi444.js` (nạp cuối, sau saigon444.js)
- Hàm `q4House()` dựng nhà ống Sài Gòn bằng khối: tầng, cửa sổ sáng/tối, ban công + lan can + chậu cây, phơi đồ, tầng trệt (quán mở / cửa cuốn / cửa sắt), mái hiên sọc, bảng hiệu, két nước, máy lạnh, ăng-ten.
- Mật độ theo địa điểm (`DENS`, đề xuất chờ Duy duyệt):

| Mức | Địa điểm | Phía sau tường | Trong ải (có va chạm) |
|---|---|---|---|
| Đông | Hẻm Tôn Đản, Ngã Ba Chợ Đêm, Dãy Sạp Bạt Đỏ, Hẻm Khói 444 | 2 hàng nhà san sát | 2–3 căn |
| Vừa | Sân Chung Cư, Kho Chợ Khóa Cửa | 2 hàng, có khoảng hở | 1 căn |
| Thưa | Bãi Giữ Xe, Mé Kênh Đen, bến hàng, Bãi Xe Vô Chủ | lác đác, cột điện, bãi trống | 0 |
| Không | Cống ngầm B3 | giữ trần hầm cũ | 0 |

- Nhà trong ải chỉ đứng sát tường sau, không đè cửa vào/ra, cửa hàng, đèn; luôn kiểm tra còn đường tới lối ra + cửa hàng (bỏ căn nhà nếu chặn).
- Gói "Sài Gòn Dị Thể" của ChatGPT: nhà phố, quán cơm tấm, quán ốc, bếp than, xe bánh mì, tiệm sửa xe, chốt bảo vệ, nhà giữ xe được dựng lại thành khối 3D cùng kích thước va chạm. Đồ nhỏ (xe máy, bàn ghế, thùng dầu, rào) vẫn dùng ảnh ChatGPT. `?khoi=anh` = xem lại kiểu ảnh phẳng cũ.
- Hiệu năng: thời gian vẽ 1 khung ~7,5 ms (trước ~5,5 ms), vẫn 60 khung/giây trên trình duyệt thử.

## 2. Slide CHUYỆN KỲ DỊ ở menu — `dist/alpha53.js` + `alpha53.css`
- Ảnh nền cả menu đổi theo chuyện (mờ, tối để chữ dễ đọc); khung bên phải: ảnh + dị thể + tiêu đề + 2 câu chuyện, chấm trang, nút "CHUYỆN KẾ ›". Tự chuyển 9 giây (14 giây nếu máy bật giảm chuyển động).
- 8 chuyện BẢN NHÁP (chờ Duy duyệt): 4 GIỜ 44 · MỒM CỐNG B3 · HẺM KHÓI 444 · CHỢ ĐÊM TÔN ĐẢN · BẾN HÀNG SỐ 7 · BÃI XE VÔ CHỦ · TẦN SỐ 44.4 · CỐNG THOÁT SỐ 4.
- Ảnh tạm: 4 ảnh có sẵn (story/hem-dem, story/cong-b3, city, sewer) + 4 ảnh chụp từ chính game (`assets/menu/chuyen/game-*.webp`).
- ChatGPT gửi ảnh: bỏ vào `dist/assets/menu/chuyen/`, khai báo trong `dist/assets/menu/chuyen.json` theo id (`anh`, có thể sửa `tieude`/`chuyen`, `"duyet": true` để bỏ chữ BẢN NHÁP, thêm id mới để thêm chuyện). `assets/menu/dithe.json` cũ vẫn đọc (thành slide thêm).

## 3. Ảnh còn thiếu — nhờ ChatGPT vẽ
Chuẩn chung: 1600×900, WebP, không chữ trong ảnh, KHÔNG vẽ bộ ba Lê Duy / Khứa Dũng / Phương Linh, tông đêm Sài Gòn của Quận 444 (đỏ đất, than chì, xanh neon, hổ phách, bê tông ướt), chừa khoảng tối ở 1/3 dưới để đặt chữ.

| id | Tên file | Nội dung ảnh |
|---|---|---|
| 4g44 | chuyen/4g44.webp | Đầu hẻm lúc 4 giờ 44, dãy đèn đường tắt dần từng ngọn, màn hình điện thoại rơi trên đất hiện bản đồ có thêm 1 con hẻm |
| mom-cong | chuyen/mom-cong.webp | Tầng hầm B3 ngập nước dưới chung cư Khu A, miệng cống tròn há ra như cái miệng, nước xoáy vào trong |
| hem-khoi | chuyen/hem-khoi.webp | Hẻm Khói 444: quán cơm tấm đêm, khói than bò ngang dọc tường thay vì bay lên, dĩa cơm bỏ dở |
| cho-dem | chuyen/cho-dem.webp | Sạp bạt đỏ chợ đêm Tôn Đản bày đồ cũ (dép, nón, điện thoại, ảnh thẻ), mái tôn phía trên cong xuống như sinh vật |
| ben-7 | chuyen/ben-7.webp | Bến hàng số 7: container 07 niêm phong dưới đèn cẩu đỏ, mặt nước đen, vết lõm từ bên trong vỏ container |
| bai-xe | chuyen/bai-xe.webp | Bãi xe vô chủ nhiều tầng, hàng xe máy phủ bụi, một chiếc tự sáng đèn pha, vé giữ xe rơi dưới đất |
| radio | chuyen/radio.webp | Trạm radio 444 cuối hẻm, ăng-ten lưới phát sóng xanh, loa phát thanh treo cột điện |
| ao-mua | chuyen/ao-mua.webp | Cống thoát nước số 4, chiếc áo mưa vàng đứng một mình không có người bên trong, nước nhỏ giọt |
