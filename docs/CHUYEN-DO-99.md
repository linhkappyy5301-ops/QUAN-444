# Quận 444 · Chuyến đò 0 giờ

Bản 9.9.0 bổ sung một câu chuyện bên lề trên Đảo Quận 444. Phiên bản này nạp từ trang gốc và đường dẫn /98/ để dùng tiếp hồ sơ mùa 98. Game Quận 4 độc lập giữ nguyên.

## Chơi thử

- Chọn **Chơi ngay → Vào phố** trên đảo hoặc **Trụ sở → Vào phố**. Nhân vật và trang phục lấy từ đội đang dùng.
- Dùng WASD, phím mũi tên, cần cảm ứng hoặc chạm mặt đường. Chạm dấu vàng, tên mục tiêu hoặc nhấn Enter để nhân vật tự tới chỗ hẹn. Khi đứng gần thuyền giấy, nhấn E để đọc. Nút có hình thuyền mở sổ ký ức.
- Tìm An ở phố ốc Vĩnh Khánh. Hỏi bé Mi về chiếc chuông, ghé miếu bến Nhà Rồng, rồi qua sông. Mỗi bờ có một thuyền giấy, đủ ba chiếc sẽ có lời kể riêng trong đoạn kết.
- Vào **Bản đồ → Bốn khu phố** để mở các cửa hàng, NPC và sổ lệnh Tôn Đản như trước. Gợi ý có thể tắt hoặc bật lại trong **Bản đồ → Cách chơi**.
- Kèo B3 dùng một buổi cho cả ba trận. Đi phố, mở thư và giải đố đều miễn lượt. Thua vẫn giữ mốc bến, nhận lại kèo tính một buổi mới. Giữ J để đánh, K để lướt, E để quét, Q để tiến hóa. Sau mỗi trận đi tới cổng thoát.
- Thắng trận cuối thì chọn **Trao thư**. Nếu đã về đảo, vào phố để tiếp tục. Hai kết truyện dùng chung phần thưởng. Sau đoạn kết có thể ghé lại từng bờ hoặc chọn **Bản đồ → Săn lại ba trùm**.

## Cách tích hợp

| Thành phần | Vai trò |
| --- | --- |
| ben-art99 và ben-pho99 | Ba tranh bối cảnh, sáu đạo cụ, sàn phối cảnh, đò qua sông, An, Mi, chú Bảy và hai thủy quái. Tích hợp bộ chuyển động và trang phục của sáu nhân vật Quận 444. |
| chuyen-do99 và tieng-do99 | Hướng dẫn theo hành động, thoại, chuông ba cao độ, tiếng bước chân và nước. Nhạc do hệ thống Quận 444 phát. |
| keo-do99 | Dùng lịch, đội, trang bị, hệ thống sát thương và thanh toán của game. Cửa cống có Cá Nuốt Chuông, dưới cây đa có Long Đò, phòng cuối có Thần Chết Không Miệng. Cổng mở đĩa nhạc vẫn xét hạng trước khi nhận kèo. |
| tunnel99 và can-chien99 | Hầm nước, khung hình thấp, bám mục tiêu và chuyển tọa độ chạm theo camera. Áp dụng cho ống hẹp, một số phòng Rắn Đen, Hầm Câm, trận Thần Chết và tuyến đò. Phòng thường giữ khung rộng. |
| life72 và street-hub | Lối vào từ đảo và Trụ sở, cùng đường quay lại bốn khu dịch vụ. |

Tiến độ dùng khóa riêng `qt444-chuyendo99` trong Q98Save để đi cùng tài khoản hiện tại. Bản chơi thử trên tên miền khác có vùng lưu riêng. Trận dở khi tải lại vẫn theo quy tắc giữ lượt đã dùng của lịch gốc.

## Kiểm thử

Chạy trên máy chủ tĩnh của dự án, để tab phía trước. Mở `tests/trip99.html?all=1&retry=1` cho khung ngang hoặc `tests/trip99.html?w=390&h=844&all=1&retry=1` cho khung dọc. Trang này thay vùng lưu trong khung thử bằng bộ nhớ tạm và gọi hàm gây sát thương để rút ngắn từng trận. Trang chơi bình thường không nạp trình kiểm thử.

- Chrome 960 × 540 và 390 × 844 đều qua mốc An, khôi phục sau khi rời phố, ba ký ức, nhịp chuông sai và đúng, thua rồi nhận lại, ba camera, kết toán chỉ một lần, hai kết và đường về phố cũ.
- Kiểm tra riêng bằng Node với DOM mô phỏng gồm điều khiển đánh thường, di chuyển và quá tải, kèo hạng F, D và S, giới hạn tuần, quét tọa độ camera, 25 phòng cũ, sáu nhân vật và trang phục mẫu. Chưa chạy trên iPhone vật lý. Màn hình dọc có thể chưa thấy trùm ở đầu kia phòng cho đến khi đi gần.
- Khi dựng lại đường dẫn dist mà các bài cũ sử dụng, nhac791 và q444-duel qua trên cả hai bản. Chín bài cũ dừng giống nhau trên 9.8.2 và 9.9.0. Bốn bài smoke, ui-fit, q444-next, q444-frontier thiếu setAttribute ở DOM giả. Năm bài hopdong444, khoi444, saigon444, alpha5, bai444 kiểm thứ tự script theo danh sách 5.x. Các bài cũ này được giữ nguyên.
