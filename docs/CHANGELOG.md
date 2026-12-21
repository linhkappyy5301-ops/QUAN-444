# Nhật ký phát triển

## 21/12/2026 · Visual Remaster 10.1–10.3 · Thử riêng

- 10.1 đồng bộ chu kỳ chân và cánh tay theo Duy gốc, thêm kiểm tra chân trụ, đòn tầm xa và mẫu trang phục.
- 10.2 đưa màu mẫu Dũng, Linh đã duyệt vào hình đứng và hành động, đối chiếu trên Godot. Giữ lớp nguồn GIMP đi kèm bản riêng. Tạm ngừng thay kiểu cư dân.
- 10.3 thêm cảnh mở màn có thể bỏ qua, tiếng màn trập ZzFX, kiểm tra bản đồ 5 khu và 34 trạng thái. Sửa nền đảo lặp, điểm đặt chân trong hẻm và xung đột phím Esc. Nội dung truyện và tệp hình riêng chỉ đi cùng gói thử.

## 21/12/2026 · Visual Remaster 10 · Nhánh thử

- Thử trên bản chơi 9.9.9d với trang riêng và dữ liệu trong bộ nhớ. Đảo 08, mẫu 04, phố 09, dân, quái và boss dùng lớp hiển thị theo vật liệu. Điều chỉnh dáng bước theo Duy cũ, giữ đòn gốc.
- Bìa dùng Băng Đỏ 444 v04. Kho chia tên theo cụm và giữ bảng màu của từng bộ. Chỉnh bầu trời, ánh đèn, mặt đường, sương, tỉ lệ người và chi tiết máy theo từng khu.
- Kiểm trên WebKitGTK và chín bộ kiểm logic. Xem [bàn giao](HANDOVER.md) về tư liệu riêng và giới hạn kiểm thử. Chờ duyệt chung.

## 21/12/2026 · Visual 09 · Duyệt tổng thể lần đầu

- Đảo 08 đã được Duy duyệt cùng mẫu Duy/Quái 04. [D17](DECISION_LOG.md). Dựng bốn cảnh thử, mẫu sinh hoạt, quái, boss và màu skin theo cùng palette. Gửi bản chơi nhỏ độc lập và phim. Không dùng ImageGen hoặc dịch vụ tốn phí.
- Kiểm kê theo cây mã chính gồm 340 hình trong choi/assets. Kiểm mô phỏng API vẽ và mã riêng, giữ bản thật. Chưa thay toàn bộ hình hoặc kiểm game đầy đủ. Không phát hành.

## 21/12/2026 · Đảo 08 · Thử chuyển động

- Dựng chuyển động từ [góc cao 07](https://github.com/linhkappyy5301-ops/QUAN-444/commit/344ca0e1f97d2c4f2a7c89721feae69b768dc6b6) theo [D16](DECISION_LOG.md). Mắt, máy, đèn, cư dân, tàu và khói có nhịp riêng. P dừng hoặc tiếp tục cả trong kính lúp.
- Sửa khoảng cách nút tạm dừng và tiêu đề trên màn hình hẹp trong mẫu. Kiểm bố cục, thao tác mô phỏng và [clip 20 giây](ASSET_REGISTRY.md). Giữ riêng thử nghiệm. Chưa đổi bản chơi.

## 21/12/2026 · Đảo 07 · Gửi duyệt góc nhìn cao

- Duy muốn một thành phố có đủ chỗ cho sinh hoạt, có lớp khối và nét vẽ đan xen, bỏ hướng ngoài hành tinh của [mẫu 06](https://github.com/linhkappyy5301-ops/QUAN-444/commit/590e04f1df5c2afc8e970f279bc66ff1853b2e70). Ghi [D15 và P07](DECISION_LOG.md).
- Dựng một tranh mới và giao diện xem gần, so trực tiếp với 06. Đã kiểm [bố cục và thao tác mô phỏng](TECHNICAL_BIBLE.md). Chỉ cập nhật tài liệu trên nhánh bàn giao. Giữ nguyên bản chơi, save và tệp 06.

## 21/12/2026 · Gửi duyệt mẫu Đảo 06

- Sau [mốc thiết kế 04](https://github.com/linhkappyy5301-ops/QUAN-444/commit/c3c1254ea01dad377b49f3785195dbb70034d86c), ưu tiên đảo và giao diện. Thử một bố cục có thể so với ảnh gốc, vào sân Trạm Radio 05, xem hai dạng Duy và bốn cặp skin có sẵn. Ghi [quyết định và phạm vi](DECISION_LOG.md) và [chi tiết kiểm](TECHNICAL_BIBLE.md).
- Bản thử và mã dựng lưu riêng. Chỉ cập nhật tài liệu trên nhánh bàn giao. Không tích hợp, gộp, phát hành hoặc sửa save.

## 21/12/2026 · Duy duyệt thiết kế Quái! Lê Duy 04

- Ghi [D12](DECISION_LOG.md) trên nhánh tài liệu sau [bản thử 04](https://github.com/linhkappyy5301-ops/QUAN-444/commit/e2e75d6e33bc101999f937a7aed8c57bad5620c8). Còn ý kiến về tỉ lệ trong demo. Chưa đổi hình hay mã, chưa chốt map và chưa phát hành.

## 21/12/2026 · Quái! Lê Duy 04 · Gửi duyệt hình và chuyển động

- Từ [mốc 03](https://github.com/linhkappyy5301-ops/QUAN-444/commit/4e8d05a4bc3df5314faf08b225d4fc21c5120f44), Duy yêu cầu giáp vai sắt thường, bỏ ống và bầu nén. Duy 1m72, quái 1m75. Giữ đầu 02, các phần còn lại của 03 và ảnh người gốc. [D10–D11](DECISION_LOG.md).
- Đã làm bảng so dáng và đoạn kiểm chuyển động 20 giây, có trình xem độc lập và phim 60 fps. [Kết quả kỹ thuật](TECHNICAL_BIBLE.md) và [bàn giao](HANDOVER.md). Tách mã quái trong tài liệu khỏi mã Phương Linh bị trùng.
- PR #20 chỉ đổi Markdown. Giữ nguyên ảnh trên kho, game, save, các nhánh thử và mã trang phục. Có thể đóng trang thử để trở lại game. Giữ bản 03 riêng nếu cần so. Chưa kiểm trên thiết bị thật, chưa duyệt hay phát hành mẫu mới.

## 21/12/2026 · Quái! Lê Duy 03 · Đã chuyển sang 04

- [PR #20](https://github.com/linhkappyy5301-ops/QUAN-444/pull/20), nhánh tài liệu `codex/q444-continuity`, mốc trước `bdbd68d`. Mã chính `b5a7100`. Đã đối chiếu bản thử chữ `cf9fb0a`. Thay trạng thái chờ ảnh bằng chờ duyệt [CHAR-003 / 03](ASSET_REGISTRY.md). Giữ nguyên Duy thường và giữ đúng phần đầu 02. Dùng thân giáp chibi theo [D07](DECISION_LOG.md).
- Trong bảng thử riêng, hai dáng đứng cùng cỡ 75, thay chênh lệch 75 và 84 ở mã đang chạy. Đã kiểm PNG nguyên bản, mép ghép, chiều cao và đế trên Canvas bằng Node 24 trên Linux. Đếm 239.001 điểm có alpha lớn hơn 0 ở lớp đầu được giữ nguyên. Kiểm các lựa chọn dạng, lớp, trạng thái đèn và đưa góc máy về giữa. Chưa kiểm nút cảm ứng, trình duyệt thật, khớp động và HUD thực tế.
- Chỉ cập nhật tài liệu trong kho. Không đổi phần chơi, tiến trình, ảnh, chữ hoặc bản phát hành. Đóng tệp độc lập để quay lại. Bảng 02 vẫn còn. Để lùi tài liệu, xem mốc `bdbd68d` rồi hoàn tác riêng commit tài liệu nếu cần. Không đặt lại nhánh.
- Từ bàn giao trước, giữ việc kiểm ngoại tuyến ở #19, tên Đấu trường và chuyển cảnh B3. Các thử nghiệm này chưa được xem là phát hành.

## 21/12/2026 · Mốc khởi động

- Đối chiếu main b5a7100 (9.9.9d) với trang /98/. Quan sát màn đầu, Đấu trường và kèo Cống Ngầm B3 bằng trình duyệt máy tính với hồ sơ khách.
- Ghi nhận sai lệch giữa gói tải ngoại tuyến và tài nguyên. [#19](https://github.com/linhkappyy5301-ops/QUAN-444/pull/19) là thử nghiệm kỹ thuật độc lập. Đã tái hiện lỗi trên mã cũ bằng mạng mô phỏng. Bản thử vượt kiểm tra 765 đường dẫn, 291 tài nguyên trực tiếp, cài mới và cập nhật bị ngắt. Chưa có kết quả thực máy cho bản sửa.
- Lập mục lục, quy tắc duyệt hình, hồ sơ quyết định, nhật ký vấn đề và bảng nghiên cứu. Không có thay đổi hình, chỉ số, lưu hoặc đóng gói trong nhánh tài liệu. Chưa phát hành bản mới.

Mỗi mốc sau ghi ngày, nhánh/commit, thay đổi quan sát được, bài thử và thiết bị, giới hạn, đường lui, quyết định còn chờ. Cập nhật [bàn giao](HANDOVER.md) để chỉ giữ công việc đang diễn ra.
