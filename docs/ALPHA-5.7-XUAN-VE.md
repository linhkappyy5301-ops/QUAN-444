# Quận 444 · Alpha 5.7 · Trụ sở Xuân Về

Bản thử nối tiếp Phố Khối 5.6 trên nhánh của PR 10. Bản này giữ nguyên cơ chế di chuyển XYZ, góc máy xiên, trường va chạm, hợp đồng ba khu, tiền thưởng, luật đấu điểm và tiến trình đã lưu. Mở game tại thư mục dist của bản triển khai.

## Đường đi ngắn để kiểm tra

- Tại menu, chọn Trụ sở. Chạm từng người, hoặc nhấn mũi tên trong ô thoại để đọc câu kế. Sau khi trả hợp đồng hoặc thất bại, quay về trụ sở trong cùng phiên để xem phản hồi. Các băng đã tới hạn vẫn phát theo luồng có sẵn.
- Chọn Sổ lệnh, chọn người dẫn đội bằng phím 1–3 hoặc các phím mũi tên, rồi nhấn Enter. Lần đầu mở có băng dẫn truyện. Hộp cơm thứ tư nằm phía trên ba hợp đồng ngẫu nhiên. Đĩa 444 mở bằng dòng nhiệm vụ nhạc.
- Dùng WASD, J, K, E, Q và các kỹ năng như trong 5.6. Ký ức kết tinh có gợi ý kết hợp theo các ký ức đã chọn trong hợp đồng. Chữ “hợp với” gợi ý cách tận dụng hai hiệu ứng đang có, không cộng thưởng ngầm.
- Mở Cài đặt từ menu hoặc màn tạm dừng. Chữ lớn, tương phản cao, HUD gọn và giảm chuyển động lưu riêng dưới khóa q444-interface-57. Cài đặt phụ thuộc trình duyệt và tên miền. Tiến trình gốc dùng khóa cũ.
- Kiểm tra Bàn bài, Xưởng Sắt, Kho đồ, Khu phố và các mục ký ức đã mở. Ảnh thẻ do chủ dự án khai báo trong danh sách artwork luôn được ưu tiên.

## Bàn giao kỹ thuật

- dist/interface57.js và dist/interface57.css gắn giao diện trên bộ điều khiển hiện có. Đừng thay nội dung các nút bằng cách tạo lại toàn bộ bảng, vì các phần mở khóa theo cốt truyện có trình xử lý riêng. Dữ liệu chuyện thử của 5.5 còn lưu để tra cứu, menu không tải hay chạy trình chiếu.
- dist/district25.js vẽ dáng nghỉ và bốn pha chạy cho mỗi người. Pha thay đổi theo quãng đường của từng thực thể. Dáng chiến đấu, nhảy và dạng tiến hóa dùng luồng gốc. Khi ảnh chưa sẵn sàng, trò chơi tiếp tục dùng ảnh dự phòng. dist/dem444.js dùng cùng nhịp vẽ cho đồng đội. dist/khoi444.js thêm ống đồng và đồng hồ theo mặt nhà mà không đổi bản đồ hay tạo vật cản.
- dist/kyuc444.js thêm nhãn theo hiệu ứng đang có và tình trạng HP. Các tỉ lệ, điều kiện, chi phí, hệ và hành động không đổi.
- Chạy các bộ kiểm tra bằng lệnh bên dưới từ gốc kho. tests/dem444.cjs còn kiểm tra đủ bốn ô hoạt ảnh, trạng thái vật lý bất biến khi vẽ, đường đi, ba người dẫn, ba kết thúc và chỉ trả thưởng một lần.

```sh
for file in tests/*.cjs; do node "$file" || exit 1; done
```

## Phạm vi mỹ thuật và tính liên tục

Tài liệu do Duy cung cấp là QUAN_444_AI_HANDOFF_PACK.zip gồm hướng dẫn 00, thế giới 01, nhân vật 02, mạch truyện 03, mỹ thuật 04. Tệp gốc và ghi chú đầy đủ được giữ riêng. Hình đúng dạng đã duyệt có ưu tiên cao nhất. Không suy diễn TXN/DXN, nguồn gốc Dị Thể hay quan hệ giữa các dạng của Duy.

Theo yêu cầu game, giữ chất Quận 4 đang sinh hoạt, nhóm Xuân Về, bỏ Chuyện kỳ dị khỏi menu. Steampunk thể hiện qua đồng cũ, đường ống, kim áp suất, nền mực in và chất giấy. Duy cao 1m72, Khứa Dũng khoảng 1m60, Phương Linh 1m65. Giữ sự ấm áp của bạn bè, vai trò ghi hình của Dũng và quyền lựa chọn của Linh.

**PROPOSAL** cho bản thử gồm căn phòng cụ thể, lời thoại, biểu trưng, tranh, dáng mới và cách trình bày các công cụ. Chưa chốt địa chỉ căn cứ hay lịch sử mới. Thẻ, hai kết thúc Âm Bản và tuyến Hộp cơm thứ tư giữ trạng thái bản thử như trước. Không đưa tài liệu nội bộ hay tiết lộ cốt truyện vào thư mục phát hành.

### Brief tạo hình

- Menu dùng Hổ Kim Giây trên mái nhà Tôn Đản, xe máy, xe cơm và ánh đồng trong mưa. Cảnh Trụ sở có góc tráng phim, ban công ngõ Sài Gòn và bàn bản đồ. Chừa sàn để ghép ba nhân vật gốc.
- Màn chọn đội dùng ba phông mực in riêng, lần lượt đỏ đất, vàng nâu và xanh băng. Tư thế nghỉ và bước chạy dựa trên các tệp human-run.png, dung-new.png và linh-new.png. Giữ trang phục và kính, hạ máy ảnh và cung khi ở nhà. Bộ chuyển động bổ sung nằm trong dist/assets/motion.
- Minh họa thẻ dựa trên duy-face.png và hai dáng nghỉ. Duy dạng Quái có một mắt đỏ dưới visor xanh và đèn mọc từ đầu. Dũng mang máy ảnh và Linh dùng tinh thể xanh nhạt. Tranh bộ ba dùng trong game, chưa phải bản in thẻ thương mại.

