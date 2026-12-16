# Quận 444 · Phố Khối 5.8 · Nhiễu sóng

Chạy từ thư mục gốc bằng `python3 -m http.server 8000 --directory dist`. Vào **Thám hiểm**, chọn người dẫn đội rồi chọn **Nhiễu sóng** trên bảng hợp đồng.

## Phạm vi câu chuyện

Đây là đề xuất nhiệm vụ trong game. Giữ nguyên hồ sơ nhân vật, nguồn gốc thế giới và những câu hỏi còn mở trong tài liệu của Duy. Hợp đồng mới thay tuyến hộp cơm. Chiến dịch Âm Bản, Trụ sở Xuân Về và các cặp skin 5.7.1–5.7.2 tiếp tục tồn tại.

Tín nhờ đội tìm cách ngắt giọng thử mic của Duy cứ phát trên loa khu phố. Mỗi ải có một người giữ băng. Mở thanh mục tiêu, ghim ⌖ bên dòng Băng cư dân và giữ thanh để tự đi. Gặp cô Tư ở Hẻm Kim Giây, chú Bảy dưới B3 và bà Ve Chai ở Bến Kênh. Nhận đủ ba đoạn trong cùng lượt để có lựa chọn Ghép nhịp. Người chơi vẫn có thể hoàn thành khi bỏ qua các cuộn băng.

## Hình và điều khiển

- Tham khảo nhịp chuyển động và cách phân lớp ánh sáng trong video Duy gửi. Giữ di chuyển tám hướng và trục cao độ của Phố Khối. Các cảnh nền riêng của game nằm ở `dist/assets/hem/district-*.webp`. Không đưa khung hình hay nhạc từ video vào game.
- `dist/pho444.js` chạy sau skins444, trước interface57. Cảnh xa dịch theo camera, nền đường được dựng một lần mỗi khu. Hẻm ướt ánh vàng, B3 xanh lạnh, Bến Kênh đón bình minh. Xem thêm `khoi444.js` cho nhà phố và `district25.js` cho chuyển động.
- Màn dọc dùng cần trái cùng cụm nút bên phải. Trên PC dùng WASD, Shift để chạy, J đánh, K lướt và E tương tác. Hỗ trợ chọn điểm đến trên nền đường. Xem `ui444.js` và `hem-hud.css`.
- Hẻm 444 và Hẻm 444 Panel dùng cho tựa, nhãn và nút. Giữ kiểu chữ thân bài dễ đọc cho lời thoại. Mã tạo phông nằm ở `tools/hem444.py`.
- `dist/dem444.js` lưu kết nhiệm vụ mới ở `qt444-nhieusong-v1` và đọc hồ sơ quét cũ từ `qt444-dem-v1`. Không xóa dữ liệu cũ.

## Kiểm tra

Chạy `for t in tests/*.cjs; do node "$t" || exit 1; done`. Bộ dem444 mô phỏng sáu chuyến, ba người dẫn, lối đi, mục tiêu, lựa chọn kết, thưởng và tải lại dữ liệu. Chạy `python3 tests/hem444.py` với fontTools và Pillow có libraqm. Kiểm tra trực tiếp trên máy thật trước khi đánh giá tốc độ khung hình hoặc phát hành rộng.

Tham khảo [Apple Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls) và [chia sẻ về chiều sâu hình ảnh HD-2D](https://www.unrealengine.com/developer-interviews/octopath-traveler-ii-builds-a-bigger-bolder-world-in-its-stunning-hd-2d-style).
