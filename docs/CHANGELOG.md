# Nhật ký phát triển

## 21/12/2026 · Quái! Lê Duy 03 · Chờ duyệt

- [PR #20](https://github.com/linhkappyy5301-ops/QUAN-444/pull/20), nhánh tài liệu `codex/q444-continuity`, mốc trước `bdbd68d`. Mã chính `b5a7100`. Đã đối chiếu bản thử chữ `cf9fb0a`. Thay trạng thái chờ ảnh bằng chờ duyệt [CHAR-003 / 03](ASSET_REGISTRY.md). Giữ nguyên Duy thường và giữ đúng phần đầu 02. Dùng thân giáp chibi theo [D07](DECISION_LOG.md).
- Trong bảng thử riêng, hai dáng đứng cùng cỡ 75, thay chênh lệch 75 và 84 ở mã đang chạy. Đã kiểm PNG nguyên bản, mép ghép, chiều cao và đế trên Canvas bằng Node 24 trên Linux. Đếm 239.001 điểm có alpha lớn hơn 0 ở lớp đầu được giữ nguyên. Kiểm các lựa chọn dạng, lớp, trạng thái đèn và đưa góc máy về giữa. Chưa kiểm nút cảm ứng, trình duyệt thật, khớp động và HUD thực tế.
- Chỉ cập nhật tài liệu trong kho. Không đổi phần chơi, tiến trình, ảnh, chữ hoặc bản phát hành. Đóng tệp độc lập để quay lại. Bảng 02 vẫn còn. Để lùi tài liệu, xem mốc `bdbd68d` rồi hoàn tác riêng commit tài liệu nếu cần. Không đặt lại nhánh.
- Từ bàn giao trước, giữ việc kiểm ngoại tuyến ở #19, tên Đấu trường và chuyển cảnh B3. Các thử nghiệm này chưa được xem là phát hành.

## 21/12/2026 · Mốc khởi động

- Đối chiếu main b5a7100 (9.9.9d) với trang /98/. Quan sát màn đầu, Đấu trường và kèo Cống Ngầm B3 bằng trình duyệt máy tính với hồ sơ khách.
- Ghi nhận sai lệch giữa gói tải ngoại tuyến và tài nguyên. [#19](https://github.com/linhkappyy5301-ops/QUAN-444/pull/19) là thử nghiệm kỹ thuật độc lập. Đã tái hiện lỗi trên mã cũ bằng mạng mô phỏng. Bản thử vượt kiểm tra 765 đường dẫn, 291 tài nguyên trực tiếp, cài mới và cập nhật bị ngắt. Chưa có kết quả thực máy cho bản sửa.
- Lập mục lục, quy tắc duyệt hình, hồ sơ quyết định, nhật ký vấn đề và bảng nghiên cứu. Không có thay đổi hình, chỉ số, lưu hoặc đóng gói trong nhánh tài liệu. Chưa phát hành bản mới.

Mỗi mốc sau ghi ngày, nhánh/commit, thay đổi quan sát được, bài thử và thiết bị, giới hạn, đường lui, quyết định còn chờ. Cập nhật [bàn giao](HANDOVER.md) để chỉ giữ công việc đang diễn ra.
