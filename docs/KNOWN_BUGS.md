# Vấn đề cần xử lý

| Mã | Bằng chứng ở mốc b5a7100 | Hành động và tiêu chí đóng |
|---|---|---|
| OFF-01 · ảnh hưởng tải về | 756 đường dẫn có hai tệp arena998 đã xóa và thiếu 11 JS/CSS mới. Worker đánh dấu lỗi khi thiếu tệp. Tải lần đầu thất bại trong mô phỏng. | [Bản thử #19](https://github.com/linhkappyy5301-ops/QUAN-444/pull/19) có 765 đường dẫn. Cần chạy trên trình duyệt thật, cài mới, tải gián đoạn, nâng cấp, thử lại khi mất mạng và đối chiếu save giả. |
| ART-01 · chuyển cảnh | Trình duyệt máy tính, khách, PvE → Bản ghi thất lạc hạng F → 2 ải. Cửa cống trong phim mở, khung điều khiển đầu ở phố. [film69.js](../choi/film69.js) chọn tên theo nhân vật, trong khi [stages444.js](../choi/stages444.js) có q4MakePlan cho kèo khu 1 nhiều ải mở trên phố. | Chưa đủ căn cứ kết luận sai bản đồ. Kiểm thêm kèo một ải và nhân vật khác. Thử để người mới giải thích đang ở đâu và sẽ đi đâu sau đoạn mở. Chờ Duy duyệt trước mọi thay đổi cảnh. |
| UX-01 · kỳ vọng chế độ chơi | Màn hình Đấu trường hiển thị PVP. [dau-truong999.js](../choi/dau-truong999.js) mô tả đối phương do máy điều khiển. | Đề xuất nhãn “Đấu đội với máy” hoặc “Đấu trường · BOT”. Kiểm trước khi người chơi bấm Tìm trận. |
| VER-01 · khó xác định bản | Menu web và trang tải ghi 9.9.8. Tiêu đề README ghi 9.8.2, mục mới và commit ghi 9.9.9d. | Đồng bộ nhãn từ một nguồn sau khi xác nhận phiên bản phát hành. Sử dụng SHA khi báo lỗi. |
| DOC-01 · hướng dẫn cũ | CLAUDE.md trỏ tới dist, trong khi luồng đang quan sát dùng /98/ và choi. PR #11 còn có tệp AGENTS.md riêng. | Đối chiếu PR #11 với tài liệu này trước khi gộp. Kiểm một phiên mới có xác định đúng trang vào. |

## Giả thuyết cần thử

- Xoay máy liên tiếp có thể làm sai vùng bấm. Chưa xác nhận trên Quận 444.
- Một số ảnh có thể được giải mã sớm hơn lúc cần. Đo chi phí trên cùng cảnh và máy trước khi nén, cắt hay trì hoãn tải.
- Hai hình cùng tên trong art-reference và choi có thể bị dùng lẫn. Kiểm kích thước, lưới và nơi gọi trước khi thay.
