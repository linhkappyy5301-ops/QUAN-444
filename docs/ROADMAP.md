# Lộ trình theo điều kiện nghiệm thu

**Đã duyệt thiết kế quái 04.** Giữ hướng chữ và nhân vật gốc. Còn ý kiến về tỉ lệ trong demo. Cần làm rõ trước khi đổi tỉ lệ hoặc ghép vào game.

1. **Đã duyệt dáng 04.** Giữ Duy 1m72 và quái 1m75 cùng mặt sàn. Giữ kính lục và giáp vai sắt thường. Giữ chữ ở Nhận kèo, Trụ sở và chỉ số chiến đấu trong danh sách cần kiểm.
2. **Duyệt đoạn thử 20 giây.** Xem hai pha biến hình, né, nhảy, ba đòn, hướng trái và phải, vật che. Sau duyệt, thử lại trong bản chơi riêng với HUD và các cỡ ở [kiểm kỹ thuật](TECHNICAL_BIBLE.md). Kiểm ánh sáng độc lập.
3. **Chuẩn hóa đội và giao diện.** Dũng rồi Linh, từng người một. Sau đó thống nhất biểu tượng đảo, thẻ kèo, trụ sở và bảng skin. Duyệt riêng từng nhóm. Giữ mã và điều kiện mở.
4. **Thử độ đa dạng kèo S.** Một kèo mẫu có thao tác khác nhau giữa các ải và hệ quả nhìn thấy ở trận cuối. So mức lặp và mong muốn chơi lại. Giữ máu, thưởng và số lượt để so. Chưa đổi hàng loạt.
5. **Kiểm phát hành.** Thử song song đường ngoại tuyến #19 bằng dữ liệu giả. Trước gói Windows và điện thoại cần kiểm lưu, hiệu năng và nguồn quyền. Mọi mốc phát hành đều cần quyết định riêng.

| Mốc | Việc | Khi nào đi tiếp |
|---|---|---|
| 0 · Giữ bản chơi | Kiểm SHA, trang vào, lưu, gói ngoại tuyến và bằng chứng phiên khách. | Bản thử tách biệt, biết cách hoàn tác. #19 cần kiểm thiết bị trước khi phát hành. |
| 1 · Chọn một cảnh | Nhận tư liệu của Duy, đối chiếu bản gốc, chọn đúng một vấn đề cần sửa. | Có một hình thử được Duy duyệt cho đúng cảnh. |
| 2 · Chơi thử | Một đoạn 15–30 giây của cảnh đang có. Giữ input, sát thương và save. Thu clip đứng, di chuyển, đánh và che khuất. | Duy duyệt khi chuyển động. Đo PC, điện thoại dọc/ngang và so trước/sau trên cùng máy. |
| 3 · Áp dụng có chọn lọc | Lần lượt nhân vật chính và đòn đánh, đồng đội và địch, cảnh vật, giao diện, âm thanh rồi skin. Kiểm từng nhóm bằng danh mục tài sản. | Các nhóm đạt tiêu chí chơi, nguồn gốc rõ, có phương án khôi phục và không phá tính năng cũ. |
| 4 · Bản thương mại | Thử gói Windows riêng, kiểm cài đặt, chuyển save, máy yếu và mất mạng. Thử nút chạm, khuyết màn hình, tạm dừng và khôi phục trên điện thoại thật. | Đánh giá công nghệ và chi phí, rà quyền nhạc, font, hình, chính sách cửa hàng tại thời điểm nộp và sự chấp thuận phát hành. |

**Đề xuất so sánh kỹ thuật ở mốc 2.** Dùng cùng góc máy và cùng chuyển động. Đo cách vẽ hiện tại trước. Chỉ thử thêm khối 3D dựng sẵn hoặc hoạt ảnh 3D xuất thành sprite nếu có vấn đề cụ thể về chiều sâu, chuyển động hoặc thời gian sửa. So chất lượng, giờ lao động cho một thay đổi, hiệu năng, kích thước và khả năng dùng lại. Quyết định đổi engine nếu có thuộc về Duy.
