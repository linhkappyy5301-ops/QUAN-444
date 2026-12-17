# QUẬN 444 · Alpha 6.4 · Săn sao băng

## Cách chơi

- Giữ một ngón để di chuyển và dùng ngón kia để đánh. Nếu vào trận từ một trang đang phóng to, chụm hai ngón ngay trên sân để thu nhỏ. Ra khỏi trận vẫn có thể phóng to ở menu.
- Quái áp sát chia hướng, quái tầm xa giữ cự ly. Đổi hướng lướt và khuất tầm nhìn để cắt đuôi. Tốc độ hồi đòn khi bám mục tiêu tăng dần từ F đến S. Dấu báo đòn và khoảng nghỉ của kỹ năng vẫn được giữ.
- Trên phố, khi thấy **ĐÁNH ĐỂ CỨU!**, đánh trúng xác sống trước khi thanh vàng đầy. Có từ 1,18 giây ở F đến 0,88 giây ở S. Người bị lây có thể cắn tiếp. Mỗi ổ dịch có tối đa 2–4 ca mới theo hạng. Người giao nhiệm vụ và nhân vật cốt truyện được giữ nguyên.
- **Sao Băng Xé Trời** có thể rơi ở khu ngoài trời của hợp đồng thường. Mỗi hợp đồng có một lần xét cơ hội từ 14% ở F tới 26% ở S. Nếu khu vực không phù hợp hoặc đang có ổ dịch, sự kiện chờ sang khu đủ điều kiện. Lần rơi thực tế có thể ít hơn. Không xuất hiện trong bài hướng dẫn, sân tập hoặc phòng trùm.
- Khi sao chạm đất, có **30 giây** để săn. Đánh trước để kích hoạt phản công. Ở nửa máu, thực thể tăng tốc và đánh lan. Hạ gục nhận ngay 16–40 xu. Rời khu hoặc hết giờ thì cuộc săn kết thúc, nhiệm vụ chính vẫn tiếp tục.

## Đổi sức lấy lợi thế

| Nhân vật | Thay đổi |
| --- | --- |
| QUÁI! Lê Duy | Hóa quái mất 12 HP. Trong dạng quái, đánh thường ×2,25. Đột kích mất 6 HP, Thiết Trảo mất 8 HP. Không thể tự hạ mình bằng chi phí kỹ năng. Sân tập miễn phí máu. |
| Khứa Dũng | Chụp đủ 6 tấm thì tự nạp phim trong 2,2 giây. Hủy đòn trước lúc chụp không mất phim. |
| Phương Linh | 78 HP, 32 ATK cơ bản. Nâng cấp cũ vẫn áp dụng. |

## Kiểm tra

Từ thư mục gốc trên nhánh mã nguồn, chạy từng tệp trong tests bằng Node hoặc Python theo đuôi tệp. Năm bộ kiểm thử mới gồm touch64, brains64, infection64, meteor64 và risks64. Kiểm tra thủ công trên điện thoại bằng cách giữ cần di chuyển, đánh liên tục, mở danh sách nhiệm vụ, xoay máy rồi chuyển ứng dụng và quay lại. Mô phỏng sự kiện trình duyệt không thay thế kiểm tra trên thiết bị thật.

Dữ liệu lưu và bản đồ dùng định dạng cũ. Bản 6.3 có tại commit d733a1b1c3683baf88745bae37bbd9a85b6013d3 của nhánh thử nghiệm.
