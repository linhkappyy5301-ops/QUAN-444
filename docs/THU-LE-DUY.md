# Quận 444 · Duyệt nét vẽ Lê Duy

**Đang chờ ảnh hoặc clip tham chiếu.** Chỉ thử Lê Duy dạng người, nguyên bản, một dáng đứng. Chưa duyệt quái thể, skin, hoạt ảnh hay thay đổi tỷ lệ toàn đội.

## Một mẫu để quyết định

1. Nhận 1–3 ảnh hoặc một đoạn phim từ Duy. Ghi riêng điều muốn lấy ở từng mẫu, chẳng hạn tỷ lệ đầu và vai, độ dày nét, cách chia mảng bóng. Dùng ảnh trụ sở và đường phố hiện tại để so độ ăn khớp. Hai mẫu chữ đỏ chỉ định hướng chữ.
2. Đề xuất một dáng nghiêng về bên phải, trọn hai bàn chân, tay gần máy thả lỏng cạnh thiết bị Sắt. Vai hơi nhô về trước, mắt nhìn ngang sau gọng kính chữ nhật. Giữ tóc đen, khăn cam đất và kính. Nếu dùng mũ ushanka nâu theo hồ sơ nhân vật, ghi rõ thay đổi so với dáng đầu trần ở trụ sở.
3. Thử nét mực đậm ở dáng ngoài, nét đứt mảnh trong nếp áo, bóng đen dưới cằm và sau vạt áo. Giữ mảng khăn đọc được khi thu nhỏ. Để chất liệu trông cũ qua một vài đường chỉ vá, tránh phủ nhiễu lên toàn thân. Chỉ chốt cách đi nét và màu sau khi đối chiếu ảnh mới.
4. Trình **một hình duy nhất**. Dùng lại chính dáng ấy ở cỡ lớn, cạnh Dũng và Linh trong trụ sở, rồi ở cỡ chiến đấu trên nền phố. Mọi chú thích dùng Băng Đỏ 444 v04. Chữ nhỏ không đồ nét. Tiêu đề đỏ đất đậm đồ đen, xanh lá đậm đồ trắng hoặc đen đơn sắc. Chờ Duy duyệt hình tĩnh trước khi làm thêm.

## Cách thử tách khỏi game

Mở bảng thử riêng trên trình duyệt. Bảng dùng hình gốc của ba người và nền trụ sở. Nạp PNG nền trong suốt vào trang thử riêng. Chỉ dùng một dáng với nhiều mức thu nhỏ, không kéo giãn từng trục. Giữ đáy giày cùng mặt đất với bản gốc. Không tải mã khởi động game, không đọc hoặc ghi hồ sơ, không đăng ký bộ nhớ đệm ngoại tuyến. Đóng trang là kết thúc thử.

| Điểm đối chiếu | Dữ kiện đọc từ mã | Khi thử |
| --- | --- | --- |
| Dáng gốc | `choi/game.js` nạp `choi/assets/human-idle.png`. `duy-idle.png` là quái thể. `choi/phong78.js` cũng trỏ tới dáng người. | Giữ nguyên cả hai tệp. Đã kiểm tra PNG đứng dạng người có kích thước 230 × 514 px. |
| Kích thước | `choi/duy24.js` dùng vùng cắt người đứng tới tọa độ 230 × 514. `choi/duy-human24.js` dùng hệ khác, 383 × 482 cho chạy. Kích thước chạy lấy theo chú thích trong mã. | Không ép bản vẽ vào kích thước chạy. Giữ bản gốc nhiều lớp. |
| Tỷ lệ chiến đấu | `choi/ti-le999.js` lấy Duy 75, Dũng 70, Linh 72 theo đơn vị vẽ trước khi phóng, thu toàn cảnh. | So ba dáng ở cùng độ sâu. Kiểm lại ở mức thu nhỏ trên điện thoại. |
| Điểm neo | `choi/rig73.js` quy dáng về cao 400 đơn vị, đai lưng (93, 249), cổ (94, 120). Lúc đứng yên, gốc chân ở (93, 400). | Nếu vai, đầu, khuỷu hay eo lệch vùng cắt, đánh dấu để chỉnh khớp ở vòng sau. |
| Trang phục | `choi/district25.js` gọi `Q73Rig.render` và có đường vẽ `Duy24`. `choi/duy24.js` lấy khung skin từ `Q444Skins.frame` và vẽ qua `ink`. | Duyệt dáng gốc trước. Chưa thay bảng khung skin, chân dung, ảnh chạy, đánh hoặc nhảy. |

## Điều kiện chuyển sang thử chuyển động

- Che tên đi vẫn nhận ra Duy nhờ dáng, kính và khăn. Khi đứng bên hai bạn, cả ba dùng cùng cách chia khối đầu, bàn tay và giày.
- Nhìn rõ khoảng hở giữa tay, thân và hai chân ở cỡ chiến đấu. Không có quầng trắng trên nền tối, giày không lơ lửng, màu khăn không chìm vào ánh đèn.
- Ghi lại mẫu đã duyệt, điểm cần sửa và quyết định của Duy. Tách đầu, khăn, thân, tay, chân và Sắt khi chuẩn bị chuyển động. Kiểm tra hai hướng, chế độ giảm chuyển động và các khung chuyển giữa đứng, chạy, đánh, nhảy trước khi thay hình trong nhánh thử.
- Giữ đường quay về hình cũ. Giữ nguyên vùng trúng đòn, tốc độ, mã trang phục, trạng thái mở khóa và dữ liệu đã lưu.
