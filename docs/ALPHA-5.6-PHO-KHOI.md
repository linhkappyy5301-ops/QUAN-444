# Quận 444 · Alpha 5.6 · Phố Khối

Nhánh nâng cấp từ bản 5.5 trên main tại 781314ab. Đây là bản chơi thử. Tình tiết về Mận, thông số sát thương và lời thoại mới chờ Duy duyệt.

## Cách chơi

Chọn **Bắt đầu chơi → nhân vật → Chọn hợp đồng**. Trong Sổ Lệnh, bấm **Hộp cơm thứ tư** ở nhóm nút cuối bảng, rồi chọn trang bị và triển khai. Hợp đồng luôn có sẵn, giữ nguyên ba ô ngẫu nhiên và chuỗi Âm Bản. Chơi lần đầu có thể gặp băng truyện trước khi đến Sổ Lệnh.

Mỗi ải có một vật chứng và một cư dân giữ băng. Tới gần rồi nhấn E hoặc nút hành động. Chọn hỗ trợ của người giữ băng để giữ đoạn ghi âm. Đủ ba băng sẽ mở thêm một lựa chọn cuối và một khoản XP bằng bonus của hợp đồng. Mở B để xem lại ghi chép và dị thể đã quét. Khi hạ đủ địch, nhặt đủ tinh thể và quét đủ mẫu, cửa cho phép qua ải. Không thể quay lại ải trước sau khi chọn Ký Ức.

| Khu | Đối thủ | Cách đọc đòn | Cảm hứng |
| --- | --- | --- | --- |
| Hẻm Kim Giây | Hổ Kim Giây | Di chuyển ngang khỏi vệt đỏ và đợi cú vồ ngược | [Quãng đường chia thời gian](https://www.youtube.com/watch?v=VqgxWYGDW1s) |
| B3 · Trời Dưới Chân | Tay Trời Lộn Ngược | Nhảy khi vòng thu đầy, né làn sóng tỏa ra | [Cúi xuống!](https://www.youtube.com/watch?v=fByHGWEzV4A) |
| Căn Nhà Số 0 | Máy Đòi Nợ | Lách giữa các tia, thu hồi xu vàng trước khi chúng biến mất | [VNDNA](https://www.youtube.com/watch?v=ogVAxPNhKHE) |

Các liên kết nhạc mở YouTube. Trò chơi vẫn dùng bộ chọn âm thanh của 5.5. Không có bản thu mới trong mã nguồn.

## Bàn giao cho Claude

- `dist/dem444-data.js` chứa các mặt bằng theo tọa độ thế giới. `dist/dem444.js` đăng ký hợp đồng, AI, hội thoại, lớp ánh sáng và dấu dẫn đường ngay sau `khoi444.js`. Giữ thứ tự script trong `dist/index.html`.
- Bản đồ dùng `q4Layout`, `Q4SG`, `Q4KHOI`, phép chiếu `pr(x,y,z)` và hệ va chạm của Phố Khối. Tranh toàn cảnh chỉ xuất hiện trên menu, hồ sơ và kết truyện. Các đạo cụ nhỏ và nhân vật dùng sprite như 5.5.
- `district25.js` thêm đồng đội vào cùng hàng đợi sắp xếp theo chiều sâu. Theo chân khi khám phá là hiệu ứng hình ảnh. AI hỗ trợ, chọn người dẫn đội, tiến hóa và kỹ năng gốc không đổi.
- `ui444.js` hỗ trợ cửa sổ hẹp và hành động nói chuyện. `story444.js` đổi nhãn phiên bản. `dem444.css` chứa các chỉnh sửa dành cho hồ sơ và chữ trên màn hình nhỏ.
- Hẻm Khói và Bãi Xe cũng có tương tác với cư dân. Chỉ đường quanh vật cản và vệt đòn đánh hoạt động cả ở các ải cũ.
- Khóa `qt444-dem-v1` lưu hồ sơ và các kết đã mở. XP, xu, lịch sử, vật chứng và số hợp đồng hoàn thành dùng hệ thống gốc. Tiến độ giữa chừng của hợp đồng không lưu khi tải lại trang. Bản chạy trên tên miền riêng có vùng lưu riêng.
- Chạy `python3 -m http.server 8000 --directory dist`. Kiểm thử bằng `node tests/dem444.cjs` và các tệp còn lại trong `tests/`. Bài mô phỏng kiểm tra đường đi, kích hoạt hội thoại và trùm, khóa cửa, chọn kết và trả thưởng. Nó di chuyển trực tiếp tới các điểm cần kiểm tra, không thay thế chơi thử bằng tay.

