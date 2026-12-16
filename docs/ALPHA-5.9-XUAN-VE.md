# QUẬN 444 · Xuân Về · Alpha 5.9

Bản thử nối tiếp [Nhiễu sóng 5.8](ALPHA-5.8-NHIEU-SONG.md). Giữ map Phố Khối, cốt truyện, các cặp skin, chỉ số chiến đấu và dữ liệu người chơi. Mở `dist/` qua máy chủ HTTP.

## Chơi bằng bàn phím

- Nhấn Enter ở menu, chọn người dẫn bằng 1, 2 hoặc 3. Nhấn P để tập, hoặc Enter để vào bảng hợp đồng. Từ bảng, N chọn Nhiễu sóng.
- Dùng mũi tên hoặc Tab để chọn, Enter xác nhận, Esc quay lại hoặc tạm dừng. Nhấn ? để xem hướng dẫn. Trong bảng chọn thả xuống, bấm trái hoặc phải để đổi giá trị.
- Trên phố dùng WASD, giữ Shift để chạy, Space để nhảy, K lướt, giữ J đánh, R và V dùng kỹ năng, Q tiến hóa. Bấm 1 hoặc 2 để gọi đồng đội. Người dẫn luôn đi một mình, kể cả khi bản lưu cũ từng bật hỗ trợ tự động.
- Sau khi gọi hỗ trợ, đánh vào mục tiêu mang dấu đôi trong 2 giây để hồi tối đa 10 EN một lần cho mỗi lượt gọi.
- T mở bảng mục tiêu, dùng mũi tên và Enter để ghim, N tự đi. Enter hoặc E tương tác hay quét. F ưu tiên nói chuyện. H mở túi, B xem hồ sơ, X hỏi rút lui.
- Trong sân tập dùng C đổi người hoặc 3, 4, 5 để chọn trực tiếp, B đặt lại, X rời sân. Bốn mẫu quái của Dũng chỉ cho mượn ở đây. Thử chiêu và quét trong sân không ghi tiến độ nhiệm vụ.

## Ghi chú phát triển

- Giữ thứ tự nạp script trong dist/index.html. keys59 điều hướng các nút sẵn có. tap59 cô lập sân tập. verbs59 vẽ biểu tượng và thời gian hồi. vfx59 và foley59 nhận sự kiện ra chiêu, va chạm, tiến hóa và hỗ trợ. reel59 dựng cảnh từ ba cuộn băng của cư dân.
- district25 và skins444 dùng chuyển động theo tốc độ, đặt chân và tiếp đất. creatures59 định chiều cao từng loại quái. khoi444 dùng chiều cao chiếu và làm mờ phần nhà che người. 75 px tương ứng khoảng 1,72 m ở cùng độ sâu. Cửa cao khoảng 92 px. Đây là quy ước hình ảnh, giữ nguyên vùng va chạm và đường đi.
- Kiểm tra từ thư mục gốc bằng `for t in tests/*.cjs; do node "$t" || exit 1; done` và `python3 tests/hem444.py`. Kiểm tra tay thêm luồng menu, sân tập, nhiệm vụ, hội thoại và trở lại bằng bàn phím. Kiểm tra bố cục dọc trên điện thoại thật trước khi phát hành rộng.
